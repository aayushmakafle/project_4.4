import './styles.css'
import{useState ,useEffect} from 'react';
function About(){
    const[users,setUsers]=useState ([]);
    const[loading,setloading]=useState(true);

    useEffect(()=>{
        const fetchUsers=async()=>{
            try{
                const response=await fetch('https://jsonplaceholder.typicode.com/users');
                const data=await response.json();
                setUsers(data);
                setloading(false);
            }catch(error){
                console.log('Error fetching users');
                setloading(false);
            }
        }
        fetchUsers();
    },[])
    return(
        <main>
            <h1>About </h1>
            {
              loading ? (<p> Loading users...</p>):(
                <ul>{users.map(user=>(
                    <li key={user.id}>
                        I am <strong>{user.name}</strong>and my email is {user.name} and my email is {user.email}
                    </li>
                ))}
                </ul>
              )
            }
        </main>
    );
}
export default About