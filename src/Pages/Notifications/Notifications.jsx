import {
  Card,
  CardHeader,
  CardBody,
  Button,
  Avatar,
  Skeleton,
} from "@heroui/react";
import {
  CheckCheck,
  Bell,
  Heart,
  MessageCircle,
  Share2,
  UserPlus,
} from "lucide-react";
import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getNotifications,
  getUnReadCountNotifications,
  markAllAsRead,
  markNotificationAsRead,
} from "../../services/notificationsServices";

export default function Notifications() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const queryClient = useQueryClient();

  // Fetch notifications
  const {
    data: notificationsResponse,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => getNotifications(1, 10, false),
    refetchInterval: 30000,
    staleTime: 10000, 
  });


  const { data: unreadCountResponse } = useQuery({
    queryKey: ["notifications-unread-count"],
    queryFn: getUnReadCountNotifications,
    refetchInterval: 30000,
  });

  const notifications = notificationsResponse?.data?.notifications || [];
  const unreadCount = unreadCountResponse?.data?.unreadCount || 0;

 
  const filteredNotifications = useMemo(() => {
    if (selectedFilter === "unread") {
      return notifications.filter((n) => !n.isRead);
    }
    return notifications;
  }, [notifications, selectedFilter]);

  // Mark all as read mutation
  const markAllAsReadMutation = useMutation({
    mutationFn: markAllAsRead,
    onSuccess: () => {
    
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({
        queryKey: ["notifications-unread-count"],
      });
    },
  });

  // Mark single notification as read
  const markAsReadMutation = useMutation({
    mutationFn: markNotificationAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({
        queryKey: ["notifications-unread-count"],
      });
    },
  });

  const handleMarkAllAsRead = () => {
    markAllAsReadMutation.mutate();
  };

  const handleMarkAsRead = (notificationId) => {
    markAsReadMutation.mutate(notificationId);
  };

  const hasUnread = unreadCount > 0;

  return (
    <Card className="shadow-sm sm:rounded-2xl">
      <CardHeader className="flex-col items-start gap-4 border-b border-slate-200 p-4 sm:p-5">
        <div className="flex w-full flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
              Notifications
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Realtime updates for likes, comments, shares, and follows.
            </p>
          </div>
          <Button
            variant="flat"
            className="w-full border border-slate-200 bg-slate-50 font-bold text-slate-700 hover:bg-slate-100 sm:w-auto"
            startContent={<CheckCheck size={15} />}
            isDisabled={!hasUnread || markAllAsReadMutation.isPending}
            isLoading={markAllAsReadMutation.isPending}
            onPress={handleMarkAllAsRead}
          >
            Mark all as read {unreadCount > 0 && `(${unreadCount})`}
          </Button>
        </div>

        {/* Filter Buttons */}
        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center">
          <Button
            radius="full"
            className={`text-sm font-bold ${
              selectedFilter === "all"
                ? "bg-[#1877f2] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
            onPress={() => setSelectedFilter("all")}
          >
            All {notifications.length > 0 && `(${notifications.length})`}
          </Button>
          <Button
            radius="full"
            className={`text-sm font-bold ${
              selectedFilter === "unread"
                ? "bg-[#1877f2] text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
            onPress={() => setSelectedFilter("unread")}
          >
            Unread {unreadCount > 0 && `(${unreadCount})`}
          </Button>
        </div>
      </CardHeader>

      <CardBody className="p-3 sm:p-4">
        <div className="space-y-2">
          {/* Loading State */}
          {isLoading && (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3"
                >
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4 rounded" />
                    <Skeleton className="h-3 w-1/2 rounded" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {isError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-8 text-center">
              <p className="text-sm font-semibold text-rose-600">
                Failed to load notifications
              </p>
              <p className="mt-1 text-xs text-rose-500">
                {error?.message || "Something went wrong"}
              </p>
              <Button
                size="sm"
                color="danger"
                variant="flat"
                className="mt-3"
                onPress={() =>
                  queryClient.invalidateQueries({ queryKey: ["notifications"] })
                }
              >
                Try Again
              </Button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !isError && filteredNotifications.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-200">
                <Bell size={24} className="text-slate-500" />
              </div>
              <p className="text-sm font-semibold text-slate-500">
                No notifications yet.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {selectedFilter === "unread"
                  ? "You're all caught up!"
                  : "We'll notify you when something happens."}
              </p>
            </div>
          )}

          {/* Notifications List */}
          {!isLoading &&
            !isError &&
            filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification._id || notification.id}
                notification={notification}
                onMarkAsRead={handleMarkAsRead}
                isPending={markAsReadMutation.isPending}
              />
            ))}
        </div>
      </CardBody>
    </Card>
  );
}

// Notification Item Component
function NotificationItem({ notification, onMarkAsRead, isPending }) {
  const getIcon = () => {
    switch (notification.type) {
      case "like":
        return (
          <Heart size={16} className="text-rose-500" fill="currentColor" />
        );
      case "comment":
        return <MessageCircle size={16} className="text-blue-500" />;
      case "share":
        return <Share2 size={16} className="text-green-500" />;
      case "follow":
        return <UserPlus size={16} className="text-purple-500" />;
      default:
        return <Bell size={16} className="text-slate-500" />;
    }
  };

  const formatTimeAgo = (createdAt) => {
    if (!createdAt) return "";

    const date = new Date(createdAt);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return "just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800)
      return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border p-3 transition hover:bg-slate-50 ${
        isPending ? "cursor-wait opacity-60" : "cursor-pointer"
      } ${
        notification.isRead
          ? "border-slate-200 bg-white"
          : "border-blue-200 bg-blue-50/50"
      }`}
      onClick={() =>
        !notification.isRead &&
        !isPending &&
        onMarkAsRead(notification._id || notification.id)
      }
    >
      <Avatar
        src={
          notification.sender?.photo ||
          notification.user?.avatar ||
          "https://pub-3cba56bacf9f4965bbb0989e07dada12.r2.dev/linkedPosts/default-profile.png"
        }
        alt={notification.sender?.name || notification.user?.name}
        size="sm"
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-800">
          <span className="font-bold">
            {notification.sender?.name || notification.user?.name || "Someone"}
          </span>{" "}
          {notification.message || notification.action}
        </p>
        <p className="mt-0.5 text-xs text-slate-500">
          {notification.timeAgo || formatTimeAgo(notification.createdAt)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        {getIcon()}
        {!notification.isRead && (
          <span className="h-2 w-2 rounded-full bg-[#1877f2]"></span>
        )}
      </div>
    </div>
  );
}
