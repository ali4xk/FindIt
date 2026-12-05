import { MOCK_ITEMS } from './mockItems';

export const MOCK_MY_POSTS = [
    {
        ...MOCK_ITEMS[0],
        status: 'open',
    },
    {
        ...MOCK_ITEMS[1],
        status: 'open',
    },
    {
        ...MOCK_ITEMS[2],
        status: 'returned',
    },
    {
        ...MOCK_ITEMS[3],
        status: 'closed',
    },
];