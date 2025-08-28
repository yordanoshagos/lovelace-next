'use client';
import Image from "next/image";
import Link from "next/link";
import useFetchUsers from "./hooks/useFecthUsers";


export default function Home() {

  const {users, loading, error} = useFetchUsers()

  return (
   <div className="bg-green-100">
    <h1 className="text-red-800 text-[50px] ">Intro to Next.js</h1>
    <p>We are learning Typscript adn Tailwind.css</p>
    <Link href={"/about"}>About Us</Link>
<div>
  {loading && <h3> Loading...</h3>}
  {error && <h3> {error} </h3>}
  <div className="grid grid-cols-3 place-items-center min-h-screen">
    {users.map(user=>( 
      <div key={user.id}>
        <div className="">
        <img alt={user.id + "image"} src={user.image} width={200} height={200} className="bg-amber-100 p-6 border-amber-100 rounded-2xl"/>
        <h3>First Name: {user.firstName}</h3>
        <h3>Last Name: {user.lastName}</h3>
        <h3>Age: {user.age}</h3>
        <h3>User Name: {user.userName}</h3>
</div>

      </div>
    ))}
  </div>
</div>


   </div>
  );
}
