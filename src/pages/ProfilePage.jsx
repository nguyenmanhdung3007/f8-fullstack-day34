import PostCard from "@/components/Post/PostCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { randomMetrics, randomTimeAgo } from "@/lib/mockData";
import {
  Bell,
  ChevronsRightLeft,
  CircleEllipsis,
  Instagram,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

function ProfilePage() {
  const { username } = useParams();
  console.log(username);

  // useState
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect
  useEffect(() => {
    console.log(123);
    // fetch data lấy tất cả các user
    fetch(`https://jsonplaceholder.typicode.com/users`)
      .then((res) => res.json())
      .then(async (users) => {
        const isFound = users.find(
          (user) => user.username.toLowerCase() === username.toLowerCase(),
        );

        console.log(isFound);

        if (!isFound) throw new Error("User không tồn tại");

        // lấy các bài post của user
        const postsRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${isFound.id}`,
        );

        console.log(123);

        const posts = await postsRes.json();

        const formattedPosts = await Promise.all(
          posts.map(async (post) => {
            const commentsRes = await fetch(
              `https://jsonplaceholder.typicode.com/comments?postId=${post.id}`,
            );

            const comments = commentsRes.json();

            return {
              ...post,
              // thêm data của author
              author: {
                name: isFound.name,
                username: isFound.username,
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

        setPosts(formattedPosts);

        setUser({
          ...isFound,
          avatarUrl: `https://avatar.iran.liara.run/public`,
          bio: "viết bio ở đây",
          followers: Math.floor(Math.random() * 500),
        });
      })
      .catch((error) => {
        console.log("Lỗi khi load data user", error);
        setError(error.message);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [username]);

  const renderPosts = () => {
    if (isLoading) return <Spinner />;

    console.log(posts);

    return (
      <div>
        {posts.map((post) => {
          return <PostCard key={post.id} post={post} />;
        })}
      </div>
    );
  };

  console.log(error);

  return (
    <div className="">
      {/* Loading state */}
      {isLoading && <Spinner className="mx-auto mt-3" />}

      {/* Error state */}
      {!isLoading && error && (
        <div className="text-destructive p-4 text-center">
          Không tìm thấy người dùng "{username}"
        </div>
      )}

      {!isLoading && !error && user && (
        <>
          {/* User Identity Section */}
          <div className="flex flex-col pt-4 pr-3 pb-2.5 pl-3">
            <div className="flex justify-between">
              <div>
                <h1 className="text-2xl font-bold">{user.name}</h1>
                <span>{user.username}</span>
              </div>
              <div>
                <Avatar className="relative size-16">
                  <AvatarImage src={user.avatarUrl} />
                  {/* trường hợp không render được ảnh thì lấy tên 2 chữ cái đầu */}
                  <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
              </div>
            </div>

            <span className="block">{user.bio}</span>

            <div className="mt-3 flex items-center justify-between">
              <span>{user.followers} followers</span>
              <div className="flex">
                <Button variant="ghost" variant="ghost" className="flex gap-1">
                  <Instagram className="size-6" />
                </Button>
                <Button variant="ghost" variant="ghost" className="flex gap-1">
                  <Bell className="size-6" />
                </Button>
                <Button variant="ghost" variant="ghost" className="flex gap-1">
                  <CircleEllipsis className="size-6" />
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Follow btn section */}
      <div className="grid grid-cols-2 gap-2.5 p-3">
        <Button>Follow</Button>
        <Button variant="outline">Mention</Button>
      </div>

      {/* Tab section */}
      <div>
        <Tabs defaultValue="threads" className="w-full">
          <TabsList className="bg-background grid w-full grid-cols-4 rounded-none border-b p-0">
            <TabsTrigger
              value="threads"
              className="dark:data-[state=active]:bg-background dark:data-[state=active]:border-foreground data-[state=active]:border-foreground rounded-none border-0 border-b border-transparent text-gray-400 data-[state=active]:text-[#000000] data-[state=active]:shadow-none"
            >
              Threads
            </TabsTrigger>
            <TabsTrigger
              value="replies"
              className="dark:data-[state=active]:bg-background dark:data-[state=active]:border-foreground data-[state=active]:border-foreground rounded-none border-0 border-b border-transparent text-gray-400 data-[state=active]:text-[#000000] data-[state=active]:shadow-none"
            >
              Replies
            </TabsTrigger>
            <TabsTrigger
              value="media"
              className="dark:data-[state=active]:bg-background dark:data-[state=active]:border-foreground data-[state=active]:border-foreground rounded-none border-0 border-b border-transparent text-gray-400 data-[state=active]:text-[#000000] data-[state=active]:shadow-none"
            >
              Media
            </TabsTrigger>
            <TabsTrigger
              value="reposts"
              className="dark:data-[state=active]:bg-background dark:data-[state=active]:border-foreground data-[state=active]:border-foreground rounded-none border-0 border-b border-transparent text-gray-400 data-[state=active]:text-[#000000] data-[state=active]:shadow-none"
            >
              Repost
            </TabsTrigger>
          </TabsList>
          <TabsContent value="threads">{renderPosts()}</TabsContent>
          <TabsContent value="replies">Replies</TabsContent>
          <TabsContent value="media">Media</TabsContent>
          <TabsContent value="reposts">Reposts</TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

export default ProfilePage;
