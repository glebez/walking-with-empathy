import { createClient } from "@/utils/supabase/server";
export default async function Dashboard() {
  const supabase = await createClient();
  const { data: dogs } = await supabase.from("dogs").select("*");
  return (
    <div>
      <h1>Dogs</h1>
      <pre>{JSON.stringify(dogs, null, 2)}</pre>
    </div>
  );
}
