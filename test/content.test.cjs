const test = require('node:test');
const assert = require('node:assert/strict');
const { ContentService } = require('../dist/content/content.service');

const context = { authUserId: 'user', activeProduct: 'MEURED', activeProductRole: 'STUDENT' };
const posts = [
  { id: 'a', title: 'Caso', _count: { comments: 2, bookmarks: 1 } },
  { id: 'b', title: 'Otro', _count: { comments: 0, bookmarks: 0 } },
];
const mock = (list) => new ContentService({
  meuredPost: { findMany: list },
  meuredVote: {
    groupBy: async () => [{ targetId: 'a', _sum: { value: 5 } }],
    findMany: async ({ where }) => {
      assert.equal(where.authUserId, 'user');
      return [{ targetId: 'a', value: -1 }];
    },
  },
}, {});

test('la lista separa voto propio, votos totales y guardados', async () => {
  const service = mock(async ({ where, include, take }) => {
    assert.equal(take, 3);
    assert.equal(where.status, 'PUBLISHED');
    assert.equal(include._count.select.bookmarks.where.authUserId, 'user');
    return posts;
  });
  const data = await service.listPosts(context, { take: 2 });
  assert.equal(data.nextCursor, null);
  assert.deepEqual(data.items, [
    { id: 'a', title: 'Caso', commentCount: 2, bookmarked: true, voteCount: 5, myVote: -1 },
    { id: 'b', title: 'Otro', commentCount: 0, bookmarked: false, voteCount: 0, myVote: 0 },
  ]);
});

test('filtra por tema, autor y guardados de la sesión antes de paginar', async () => {
  const service = mock(async ({ where, cursor, skip }) => {
    assert.equal(where.bookmarks.some.authUserId, 'user');
    assert.equal(where.authorAuthUserId, 'autor');
    assert.equal(where.categoryId, 'casos');
    assert.deepEqual(cursor, { id: 'prev' });
    assert.equal(skip, 1);
    return posts;
  });
  const page = await service.listPosts(context, { take: 1, cursor: 'prev', saved: true, categoryId: 'casos', authorAuthUserId: 'autor' });
  assert.equal(page.items.length, 1);
  assert.equal(page.nextCursor, 'a');
});

test('el detalle exige publicación visible y conserva la participación', async () => {
  const service = mock(async ({ where }) => {
    assert.equal(where.status, 'PUBLISHED');
    return posts.filter(item => where.id === item.id);
  });
  const item = await service.getPost(context, 'a');
  assert.equal(item.myVote, -1);
  assert.equal(item.voteCount, 5);
  await assert.rejects(service.getPost(context, 'retirada'), { status: 404 });
});
