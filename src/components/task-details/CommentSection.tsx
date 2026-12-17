import { getUser } from "@/data/seed";
import { fieldClass } from "@/lib/styles";
import type { Comment } from "@/types";
import { MessageSquare, Send } from "lucide-react";
import { useState } from "react";
import Avatar from "../ui/Avatar";
import { formatDistanceToNow, parseISO } from "date-fns";

interface Props {
  comments: Comment[];
  onAdd: (body: string) => void;
}

const CommentSection = ({ comments, onAdd }: Props) => {
  const [body, setBody] = useState("");

  const submit = () => {
    const text = body.trim();
    if (!text) return;
    onAdd(text);
    setBody("");
  };

  return (
    <section className="space-y-3 border border-line rounded-card p-5">
      <h3 className="flex gap-2 mb-4 items-center text-sm font-bold">
        <MessageSquare size={14} className="text-info" strokeWidth={2.5} />
        Comments ({comments.length})
      </h3>
      {comments.length === 0 && (
        <p className="text-sm text-muted">No comments yet.</p>
      )}

      <ul className="space-y-3">
        {comments.map((c) => {
          const author = getUser(c.authorId);
          return (
            <li key={c.id} className="flex gap-3">
              <Avatar
                name={author?.name ?? "?"}
                color={author?.avatarColor}
                size="md"
              />
              <div className="min-w-0 flex-1 text-sm">
                <p className="text-xs text-muted">
                  <span className="font-semibold text-fg">
                    {author?.name ?? "Unknown"}
                  </span>
                  <span className="ml-1 text-[11px]">
                    {formatDistanceToNow(parseISO(c.createdAt), {
                      addSuffix: true,
                    })}
                  </span>
                </p>
                <div className="mt-1 rounded-lg rounded-tl-none bg-elevated p-3">
                  <p className="whitespace-pre-wrap text-xs break-words">
                    {c.body}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-2">
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Write a comment..."
          className={`${fieldClass} mt-0`}
        />

        <button
          onClick={submit}
          disabled={!body.trim()}
          className="bg-bg-2 min-w-11 h-10 mt-0 px-3 border border-line rounded-xl hover:bg-bg active:scale-97 focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send size={16} className="text-info" />
        </button>
      </div>
    </section>
  );
};

export default CommentSection;
