import CommentModal from "@/components/Post/CommentModal";
import PostCard from "@/components/Post/PostCard";
import PostCardDetail from "@/components/Post/PostCardDetail";
import { Spinner } from "@/components/ui/spinner";
import { randomMetrics, randomTimeAgo } from "@/lib/mockData";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

function PostDetailPage() {
  // lấy id post
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    // fetch post
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then(async (post) => {
        // lấy thông tin của post
        const [authorRes, commentsRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`),
          fetch(
            `https://jsonplaceholder.typicode.com/comments?postId=${post.id}`,
          ),
        ]);

        const author = await authorRes.json();
        const comments = await commentsRes.json();
        const mockPost = {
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

        setPost(mockPost);
        setComments(comments);
      })
      .catch((error) => {
        console.log("Không thể fetch data cho bài post", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading || !post) return <Spinner />;
  return (
    <div className="">
      <PostCardDetail
        post={post}
        comments={comments}
        onOpenCommentModal={() => setOpenModal(true)}
      />

      <CommentModal open={openModal} onClose={() => setOpenModal(false)} />
    </div>
  );
}

export default PostDetailPage;
