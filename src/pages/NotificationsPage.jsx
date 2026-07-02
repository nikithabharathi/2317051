import { useState } from "react";
import {
  Alert,
  Badge,
  Box,
  CircularProgress,
  Divider,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

import { NotificationCard } from "../components/NotificationCard";
import { NotificationFilter } from "../components/NotificationFilter";
import { useNotifications } from "../hooks/useNotifications";
import { fetchNotifications } from "../apis/notifications";
import { useEffect } from "react";


export function NotificationsPage() {
  const [filter, setFilter] = useState();
  const [page, setPage] = useState("1");

  const { notifications, totalPages, loading, error } = useNotifications();

  const unreadCount = 2;
  const filteredNotifications = notifications.filter((n) => {
    if (!filter || filter === "All") {
      return true;
    }
    return n.type === filter;
  });

  useEffect(() => {
    const load = async () => {
      const data = await fetchNotifications();
      console.log("Fetched notifications:", data.notifications);
    };

    load();
  }, []);
  style = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
  };

  if (loading) {
    return (
      <Box sx={style}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={style}>
        <Alert severity="error">Failed to load notifications: {error}</Alert>
      </Box>
    );
  }

  if (!loading && notifications.length === 0) {
    return (
      <Box sx={style}>
        <Alert severity="info">No notifications available.</Alert>
      </Box>
    );
  } 
  print("Notifications:", notifications);
  <Box sx={style}>
    <Alert severity="info">No notifications available.</Alert>
  </Box>

  const filteredNotifications = notifications.filter((n) => {
    if (!filter || filter === "All") {
      return true;
    }
    return n.type === filter;
  });

  const handleFilterChange = (newFilter) => {

  };

  const handlePageChange = (_, newPage) => {

  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Stack direction="row" alignItems="center" spacing={1.5} mb={3}>
        <Badge badgeContent={unreadCount} color="primary" max={99}>
          <NotificationsIcon sx={{ fontSize: 28 }} />
        </Badge>
        <Typography variant="h5" fontWeight={700}>
          Notifications
        </Typography>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      <Box sx={{ marginBottom: 3 }}>
        <NotificationFilter value={filter} onChange={handleFilterChange} />
      </Box>

      {true && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">Failed to load notifications: {error}</Alert>
      )}

      {loading && !error && notifications.length == "0" && (
        <Alert severity="info">Something message</Alert>
      )}

      {loading && !error && notifications.length > 0 && (
        <Stack spacing={1.5}>
          {notifications.map((n) => (
            <></>
          ))}
        </Stack>
      )}

      {!loading && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}
export default function NotificationsPage() {
  const{
  notifications, totalPages, loading, error } = useNotifications();
  if(loading){
    return      <h2> Loading...</h2>;
    
  }
  return (
    <div>
      <h1> Top 10 Notifications</h1>
      {notifications.map((notification) => (
        <NotificationCard key={notification.id} notification={notification} />
      ))}
    </div>
  );
}