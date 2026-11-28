import { useState, useEffect, useRef, useCallback } from "react";
import { TopBar } from "./Home/Topbar";
import { PostCard } from "./Home/PostCard";
import { SkeletonCard } from "./Home/SkeletionCard";

// --- Types ---
interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  tag: string;
}

interface FetchPostsResult {
  posts: Post[];
  hasMore: boolean;
}

// --- Mock API (simulates fetching posts) ---
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const MOCK_POSTS: Post[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  title: `The Art of Mindful Coding #${i + 1}`,
  content:
    "Discover how incorporating mindfulness into your daily programming routine can boost productivity, reduce burnout, and lead to more elegant solutions.",
  author: ["Alex Rivera", "Sam Chen", "Jordan Lee"][i % 3],
  date: new Date(Date.now() - i * MS_PER_DAY).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }),
  tag: ["Development", "Design", "Career"][i % 3],
}));

const fetchPosts = (
  page: number,
  limit: number = 5,
): Promise<FetchPostsResult> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * limit;
      const end = start + limit;
      const posts = MOCK_POSTS.slice(start, end);
      const hasMore = end < MOCK_POSTS.length;
      resolve({ posts, hasMore });
    }, 600);
  });
};

// --- Main Blog Home Page Component ---
function BlogHomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Load posts function
  const loadMorePosts = useCallback(async (): Promise<void> => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const { posts: newPosts, hasMore: more } = await fetchPosts(page);
      setPosts((prev) => [...prev, ...newPosts]);
      setHasMore(more);
      setPage((prev) => prev + 1);
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore]);

  // Initial load
  useEffect(() => {
    loadMorePosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMorePosts();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMorePosts, hasMore, loading]);

  return (
    <div className="min-h-screen bg-[#f8f9fb] font-sans text-slate-900">
      <TopBar />
      <main className="mx-auto max-w-2xl px-6 pb-20 pt-10">
        <div className="mb-8">
          <h1 className="text-2xl font-normal">
            <span className="font-bold text-blue-600">Simple</span>{" "}
            <span className="text-black">Space</span>
          </h1>
          <h1 className="mb-2 text-[32px] font-extrabold tracking-tight text-slate-900">
            Latest Stories
          </h1>
          <p className="text-base text-gray-500">
            Thoughts, tutorials, and ideas from our community
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}

          {loading && (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          )}
        </div>

        {/* Sentinel element for infinite scroll */}
        <div ref={sentinelRef} className="h-px" />

        {!hasMore && posts.length > 0 && (
          <p className="mt-10 p-5 text-center text-[15px] text-gray-400">
            You've reached the end. Thanks for reading! ✨
          </p>
        )}

        {!loading && posts.length === 0 && (
          <p className="mt-10 p-5 text-center text-[15px] text-gray-400">
            No posts yet. Check back soon!
          </p>
        )}
      </main>
    </div>
  );
}

export default BlogHomePage;
