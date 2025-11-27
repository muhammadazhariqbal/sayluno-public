import { OnBoardingScreen } from "@/screens/OnBoarding";
import TasksAI from "@/screens/TasksAI";
import { isFreshStart } from "@/utils";
import { useEffect, useState } from "react";

export default function Home() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function fetchUser() {
      setUser(await isFreshStart());
    }
    fetchUser();
  }, []);

  return user ? <TasksAI /> : <OnBoardingScreen />;
}
