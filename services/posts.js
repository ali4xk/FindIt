import { supabase } from './supabase';

const bucket = supabase.storage.from('items');
const fields = 'id,user_id,title,description,type,category,location,date,photo,status,created_at,profiles(full_name)';
const icons = {
    Electronics: 'headset-outline', Accessories: 'wallet-outline',
    Books: 'book-outline', Documents: 'card-outline', Clothing: 'shirt-outline',
};

export async function getPosts(owner, id) {
    let query = supabase.from('posts').select(fields).order('created_at', { ascending: false });
    if (owner) query = query.eq('user_id', owner);
    if (id) query = query.eq('id', id);
    const { data, error } = await query;
    if (error) throw error;

    const paths = data.map(post => post.photo).filter(Boolean);
    const urls = {};
    if (paths.length) {
        const result = await bucket.createSignedUrls(paths, 3600);
        if (result.error) throw result.error;
        result.data.forEach(file => { urls[file.path] = file.signedUrl; });
    }
    return data.map(post => ({
        ...post, postedBy: post.profiles["full_name"],
        image: urls[post.photo], icon: icons[post.category] || 'cube-outline',
    }));
}

export async function getItem(id) {
    const [item] = await getPosts(null, id);
    if (item?.type === 'found' && item.status === 'open') {
        const { data, error } = await supabase.rpc('question_for', { item: id });
        if (error) throw error;
        return { ...item, question: data };
    }
    return item;
}

export async function savePost(values, original, photo, userId) {
    let path = original?.photo || null;
    if (!photo) path = null;
    else if (photo.uri !== original?.image) {
        const bytes = await fetch(photo.uri).then(response => response.arrayBuffer());
        if (bytes.byteLength > 5242880) throw new Error('Choose a photo under 5 MB.');
        const mime = photo.mimeType || 'image/jpeg';
        if (!['image/jpeg','image/png','image/webp'].includes(mime)) {
            throw new Error('Choose a JPEG, PNG or WebP image.');
        }
        path = userId + '/' + Date.now() + '.' + mime.split('/')[1];
        const upload = await bucket.upload(path, bytes, { contentType: mime });
        if (upload.error) throw upload.error;
    }
    const post = { ...values, photo: path };
    const table = supabase.from('posts');
    const query = original ? table.update(post).eq('id', original.id) : table.insert(post);
    const { error } = await query.select('id').single();
    if (error) {
        if (path && path !== original?.photo) await bucket.remove([path]);
        throw error;
    }
    if (original?.photo && original.photo !== path) await bucket.remove([original.photo]);
}

export async function changeStatus(id, status) {
    const { error } = await supabase.from('posts').update({ status }).eq('id', id).select('id').single();
    if (error) throw error;
}
