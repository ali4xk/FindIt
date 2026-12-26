import { supabase } from './supabase';

export async function getClaims() {
    // The database only returns claims submitted by me or made on my posts.
    const { data, error } = await supabase.from('claims')
        .select('*, profiles(full_name), posts(id,title,user_id,status,profiles(full_name))')
        .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
}

export async function submitClaim(postId, answer) {
    if (!answer.trim() || answer.trim().length > 1000) throw new Error('Enter an answer up to 1,000 characters.');
    const { error } = await supabase.from('claims').insert({ post_id: postId, answer: answer.trim() });
    if (error?.code === '23505') throw new Error('You already claimed this item.');
    if (error) throw error;
}

export async function reviewClaim(id, status, instructions) {
    const handover = status === 'approved' ? instructions.trim() : null;
    if (status === 'approved' && (!handover || handover.length > 500)) {
        throw new Error('Enter handover instructions up to 500 characters.');
    }
    const { error } = await supabase.from('claims').update({ status, handover })
        .eq('id', id).eq('status', 'pending').select('id').single();
    if (error) throw error;
}
