import "./App.css";
import UserDetails from "./UserDetails";
import { UserUseRefExmp } from "./UserUseRefExmp";

function App() {
  const UserInfo = {
    name: "Santha",
    age: 22,
    phoneNo: "1234567890",
    place: "Madurai",
  };

  return (
    <>
      <h1>Hello im app</h1>
      <UserDetails
        name={UserInfo.name}
        age={UserInfo.age}
        phoneNo={UserInfo.phoneNo}
        place={UserInfo.place}
      />
      <UserUseRefExmp></UserUseRefExmp>
    </>
  );
}

export default App;
