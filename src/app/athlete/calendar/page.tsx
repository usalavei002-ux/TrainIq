import getCurrentUser from "@/src/entities/user/api/getCurrentUser";
import MyCalendar from "@/src/pages/calendar/Calendar";

export default async function Page() {
  const user = await getCurrentUser()

  return (
    <MyCalendar userId={user.id} />
  );
}