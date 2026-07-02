export function fetchNotifications() {
    const url = "http://4.224.186.213/evaluation-service/notifications";
    return fetch(url)
        .then((response) => response.json())
        .then((data) => data)
        .catch((error) => {
            console.error("Error fetching notifications:", error);
            return { notifications: [] };
        });
     

}
