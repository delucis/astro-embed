import { test } from 'uvu';
import * as assert from 'uvu/assert';
import { makeSafeGetter } from '../packages/astro-embed-utils/index.ts';
import { fetchMastodonPost } from '../packages/astro-embed-mastodon/src/utils.ts';
import { resolvePost } from '../packages/astro-embed-bluesky/src/utils.ts';

/** Create a stub fetch that records requested URLs and returns `body`. */
function stubFetch(body, contentType = 'application/json') {
	const calls = [];
	const fetch = async (input) => {
		calls.push(String(input instanceof Request ? input.url : input));
		return new Response(
			typeof body === 'string' ? body : JSON.stringify(body),
			{ status: 200, headers: { 'content-type': contentType } }
		);
	};
	return { fetch, calls };
}

test('makeSafeGetter uses a custom fetch', async () => {
	const safeGet = makeSafeGetter((res) => res.json());
	const { fetch, calls } = stubFetch({ ok: true });
	const result = await safeGet('https://example.com/custom-fetch.json', {
		fetch,
	});
	assert.equal(result, { ok: true });
	assert.equal(calls, ['https://example.com/custom-fetch.json']);
});

test('makeSafeGetter returns undefined if a custom fetch throws', async () => {
	const safeGet = makeSafeGetter((res) => res.json());
	const originalError = console.error;
	console.error = () => {};
	try {
		const result = await safeGet('https://example.com/throws.json', {
			fetch: async () => {
				throw new Error('nope');
			},
		});
		assert.is(result, undefined);
	} finally {
		console.error = originalError;
	}
});

test('fetchMastodonPost uses a custom fetch', async () => {
	const { fetch, calls } = stubFetch({ id: '123', language: 'en' });
	const post = await fetchMastodonPost(
		'https://mastodon.example/@user/112937553683639459',
		{ fetch }
	);
	assert.is(post?.id, '123');
	assert.equal(calls, [
		'https://mastodon.example/api/v1/statuses/112937553683639459',
	]);
});

test('resolvePost uses a custom fetch', async () => {
	const uri =
		'at://did:plc:uwbl4k3tza7eyjv3morkrld2/app.bsky.feed.post/3la2snrsnhd2a';
	const { fetch, calls } = stubFetch({ posts: [{ uri }] });
	const post = await resolvePost(
		'https://bsky.app/profile/did:plc:uwbl4k3tza7eyjv3morkrld2/post/3la2snrsnhd2a',
		{ fetch }
	);
	assert.is(post?.uri, uri);
	assert.is(calls.length, 1);
	assert.match(
		calls[0],
		/^https:\/\/public\.api\.bsky\.app\/xrpc\/app\.bsky\.feed\.getPosts/
	);
});

test.run();
