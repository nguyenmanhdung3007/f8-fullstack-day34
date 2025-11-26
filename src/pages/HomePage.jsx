import PostCard from "@/components/Post/PostCard";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { randomMetrics, randomTimeAgo } from "@/lib/mockData";
import { Fence } from "lucide-react";
import { useEffect, useState } from "react";

function HomePage() {
  // State
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lấy các bài post
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then((res) => res.json())
      .then(async (posts) => {
        // lấy thông tin của user của post

        const enhancedPost = await Promise.all(
          posts.map(async (post) => {
            const [authorRes, commentsRes] = await Promise.all([
              fetch(
                `https://jsonplaceholder.typicode.com/users/${post.userId}`,
              ),
              fetch(
                `https://jsonplaceholder.typicode.com/comments?postId=${post.id}`,
              ),
            ]);

            const author = await authorRes.json();
            const comments = await commentsRes.json();
            return {
              ...post,
              // thêm data của author
              author: {
                name: author.name,
                username: author.username,
                avatarUrl: "https://avatar.iran.liara.run/public",
              },
              // mock data ngày tạo và metrics
              metrics: {
                comments: comments.length, // dùng từ API
                likes: randomMetrics().likes,
                shares: randomMetrics().shares,
              },
              created: randomTimeAgo(),
            };
          }),
        );

        setPosts(enhancedPost);
      })
      .catch((error) => {
        console.log("Không thể lấy được dữ liệu các bài post: ", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const renderPosts = () => {
    if (isLoading) return <Spinner />;

    return (
      <div>
        {posts.map((post) => {
          return <PostCard key={post.id} post={post} />;
        })}
      </div>
    );
  };
  //
  return (
    <div className="">
      <Tabs defaultValue="for-you" className="w-full">
        <TabsList className="bg-background grid w-full grid-cols-2 rounded-none border-b p-0">
          <TabsTrigger
            value="for-you"
            className="dark:data-[state=active]:bg-background dark:data-[state=active]:border-foreground data-[state=active]:border-foreground rounded-none border-0 border-b border-transparent text-gray-400 data-[state=active]:text-[#000000] data-[state=active]:shadow-none"
          >
            For you
          </TabsTrigger>
          <TabsTrigger
            value="following"
            className="dark:data-[state=active]:bg-background dark:data-[state=active]:border-foreground data-[state=active]:border-foreground rounded-none border-0 border-b border-transparent text-gray-400 data-[state=active]:text-[#000000] data-[state=active]:shadow-none"
          >
            Following
          </TabsTrigger>
        </TabsList>
        <TabsContent value="for-you">{renderPosts()}</TabsContent>
        <TabsContent value="following">following</TabsContent>
        <TabsContent value="ghost">ghost</TabsContent>
      </Tabs>

      {/* Desktop List */}
      {/* <div className="hidden flex-col min-[700px]:flex">{renderPosts()}</div> */}
    </div>
  );
}

export default HomePage;
