import { Suspense } from "react";

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <div className="container mx-auto py-16 px-4">
      <h1>Article: {slug}</h1>
    </div>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto py-16 px-4">
          <p>Loading article...</p>
        </div>
      }
    >
      <BlogPostContent params={params} />
    </Suspense>
  );
}