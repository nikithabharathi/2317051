import { useState, useEffect } from "react";
import { fetchNotifications } from "../apis/notifications";

export default function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios .get("http://4.224.186.213/evaluation-service/notifications").then((res)=>{
      console.log("Fetched notifications:", res.data.notifications);
      setNotifications(res.data.notifications||[]);
    }).catch((err)=>{
      console.error("Error fetching notifications:", err);
      setError(err);
    }).finally(()=>{
      setLoading(false);
    });
     
    return {notifications, total, loading, error};
  }, []);
}

const API_URL="http://4.224.186.213/evaluation-service/notifications";

const priority={
  Placement:3,
  Result:2,
  Event:1,
};
export default function useNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      try{
        const response = await fetch(API_URL);
        const topNotifications=response.data.notifications.sort((a,b)=>{
          const p1=priority[a.type]|| 0;
          const p2=priority[b.type]||0;
          if(p1!==p2){
            return p2-p1;
          }
          return new Date(b.timestamp)-new Date(a.timestamp);
        }).slice(0,10);
        setNotifications(topNotifications);
      }catch(error){
        console.error("Error fetching notifications:", error);
        setError(error);
      }finally{
        setLoading(false);
      }
    };
    
      fetchNotifications();
    },[]);
    return { notifications, total, loading, error };
}

