import React from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  tag: string;
}

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <article className="cursor-pointer rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          {post.tag}
        </span>
      </div>
      <h2 className="mb-2.5 text-[21px] font-bold leading-snug text-slate-900">
        {post.title}
      </h2>
      <p className="mb-5 text-[15px] leading-relaxed text-gray-600">
        {post.content}
      </p>
      <div className="flex items-center justify-between border-t border-gray-100 pt-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
            {post.author.charAt(0)}
          </div>
          <span className="text-sm font-semibold text-gray-700">
            {post.author}
          </span>
        </div>
        <span className="text-[13px] text-gray-400">{post.date}</span>
      </div>
    </article>
  );
};
