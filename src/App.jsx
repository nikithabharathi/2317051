export default function App() {
  function handleNotificationClick(notification) {
      if (notification.type === "Placement") {
          window.location.href = "/placement";
      } else if (notification.type === "Result") {
          window.location.href = "/result";
      } else if (notification.type === "Event") {
          window.location.href = "/event";
      }
  }
  if (window.location.pathname === "/") {
    window.location.href = "/notifications";
  }
  


  return (
    <div>
      <h1>Notifications</h1>
      <NotificationsPage onNotificationClick={handleNotificationClick} />
    </div>
  );  
  return "Notifications App";
}