import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { signOut } from "firebase/auth";
import { authService } from "../firebase/firebaseConfig";

export const Profile = () => {
  const context = useContext(AuthContext);
  const user = context?.user;

  //   const { data, error } = await supabase
  //   .from('your_table_name')
  //   .update({ status: 'completed' })
  //   .eq('id', context?.user?.uid)

  return (
    <>
      <h1>Profile</h1>
      <div>
        <p>Email: {user?.email ?? "—"}</p>
        <p>UID: {user?.uid ?? "—"}</p>
      </div>
      <button style={{ width: "150px" }} onClick={() => signOut(authService)}>
        Sign out
      </button>
    </>
  );
};
