// import { useEffect, useState } from 'react';
// import './App.css'
// import axios from 'axios';

// function App() {
//   const [students, setStudents] = useState([])//initially useState has an empty array
//   const [id, setID] =useState('')
//   const [name,setName] = useState('')
//   const [course,setCourse] = useState('')

// console.log(id,name,course)


//   //if only await will be used without async whole project will be kept on hold
//   async function fetchAllStudents() {
//     const response = await axios.get('http://127.0.0.1:8000/students')//without await js compiler will run before fetching axios api data and res.data might be empty and code might crash
//     const result = response.data
//     setStudents(result)
//   }
//   // useEffect(function,array)
//   useEffect(() => {
//     fetchAllStudents()
//   },[])

//   function saveId(){
//     window.alert('Input Change')
//   }

//   function saveID(event){
//     setId(event.target.value)       // console.log(event.target.value)  -->>> in inspect after entering value ispect : go to event -> target -> value = here you found whatever ou have  written in the box 
//   }
//   function saveName(event){
//     setName(event.target.value)      
//   }  
//   function saveCourse(event){
//     setCourse(event.target.value)       
//   }
//   //student is a variable that will get data from api   conventionally setStudents will be a function to manipulate
//   // return statement is for html and css
//   return (
//     <div className='container'>
//       <h1>Student Management System</h1>
//       <form className='student-form'>
//         <input type="number" placeholder='ID' onChange={saveId}/>
//         <input type="text" placeholder='Name'/>
//         <input type="text" placeholder='Course' />
//         <button>Submit</button>
//       </form>

//       <table>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Course</th>
//             <th>Edit</th>
//             <th>Delete</th>
//           </tr>
//         </thead>
//         <tbody>
//           {
//             students.map((s) => {
//               return (
//                 <tr>
//                   <td>{s.id}</td>
//                   <td>{s.name}</td>
//                   <td>{s.course}</td>
//                   <td><button className='edit-btn'>Edit</button></td>
//                   <td><button className='delete-btn'>Delete</button></td>
//                 </tr>
//               )
//             })
//           }
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default App;



// import { useEffect, useState } from 'react';
// import './App.css'
// import axios from 'axios';

// function App() {
//   const [students, setStudents] = useState([])//initially useState has an empty array
//   const[id,setId]=useState('')
//   const[name,setName]=useState('')
//   const [course, setCourse] = useState('')
//   const [isEdit, setIsEdit] = useState(false)
//   const [editId, setEditId] = useState('')

  

//   //if only await will be used without async whole project will be kept on hold
//   async function fetchAllStudents() {
//     const response = await axios.get('http://127.0.0.1:8000/students')//without await js compiler will run before fetching axios api data and res.data might be empty and code might crash
//     const result = response.data
//     setStudents(result)
//   }
//   // useEffect(function,array) syntax
//   useEffect(() => {
//     fetchAllStudents()
//   },[])

//   function saveId(event) {
//     setId(event.target.value)
//   }
//   function saveName(event) {
//     setName(event.target.value)
//   }
//   function saveCourse(event) {
//     setCourse(event.target.value)
//   }


//   //day 6 started from onclick event
//   async function submitform() {
//     if(isEdit) {
//       const response = await axios.put(`http://127.0.0.1:8000/students/${editId}`, {
//         id : Number(id),
//         name : name,
//         course : course
//       });

//       window.alert(response.data.detail);

//       setIsEdit(false);
//       setEditId('');
//     }
//     else {
//       const response = await axios.post('http://127.0.0.1:8000/students', {
//         id : Number(id),
//         name : name,
//         course : course
//       });

//       window.alert(response.data.detail);
//     }

//     fetchAllStudents();

//     setId('');
//     setName('');
//     setCourse('');
//   }

//   function editData(s) {
//     setEditId(s.id)////to pass id as path parameter in put method for updation
//     setId(s.id)
//     setName(s.name)
//     setCourse(s.course)
//     setIsEdit(true)
//   }

//   //student is a variable that will get data from api   conventionally setStudents will be a function to manipulate
//   // return statement is for html and css
//   return (
//     <div className='container'>
//       <h1>Student Management System</h1>
//       <form className='student-form' onSubmit={(event) => {
//         event.preventDefault();
//         submitform();
//       }}>
//         <input type="number" placeholder='ID' onChange={saveId} value={id}/>
//         <input type="text" placeholder='Name' onChange={saveName} value={name}/>
//         <input type="text" placeholder='Course' onChange={saveCourse} value={course}/>
//         <button type="submit">{isEdit ? 'Update' : 'Submit'}</button>
//       </form>

//       <table>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Course</th>
//             <th>Edit</th>
//             <th>Delete</th>
//           </tr>
//         </thead>
//         <tbody>
//           {
//             students.map((s) => {
//               return (
//                 <tr key={s.id}>
//                   <td>{s.id}</td>
//                   <td>{s.name}</td>
//                   <td>{s.course}</td>
//                   <td>
//                     <button type="button" className='edit-btn' onClick={() => {editData(s)}}>
//                       Edit
//                     </button>
//                   </td>
//                   <td>
//                     <button type="button" className='delete-btn'>
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               )
//             })
//           }
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default App;


import { useEffect, useState } from 'react';
import './App.css'
import axios from 'axios';

function App() {
  const [students, setStudents] = useState([])//initially useState has an empty array
  const[id,setId]=useState('')
  const[name,setName]=useState('')
  const [course, setCourse] = useState('')
  const [isEdit, setIsEdit] = useState(false)
  const [editId,setEditId]=useState('')


  const BASE_URL = 'https://student-management-backend-yhe7.onrender.com'
  

  //if only await will be used without async whole project will be kept on hold
  async function fetchAllStudents() {
    const response = await axios.get(`${BASE_URL}/students`)
    const result = response.data
    setStudents(result)
  }


  async function deleteData(id) {
    const response = await axios.delete(`${BASE_URL}/students/${id}`)

    window.alert(response.data.detail)

    await fetchAllStudents()
  }


  // useEffect(function,array) syntax
  useEffect(() => {
    fetchAllStudents()
  },[])

  function saveId(event) {
    setId(event.target.value)
  }

  function saveName(event) {
    setName(event.target.value)
  }

  function saveCourse(event) {
    setCourse(event.target.value)
  }

  async function submitForm() {
   
    if (isEdit) {
      //${} is template literal is just like fstring variable to add variable editId in string
      const response = await axios.put(`${BASE_URL}/students/${editId}`, {
        id: Number(id),
        name: name,
        course: course
      })

      window.alert(response.data.detail)

      setIsEdit(false)
      setEditId('')
    }
    else {
      const response = await axios.post(`${BASE_URL}/students`, {
        id: Number(id),
        name: name,
        course: course
      })

      window.alert(response.data.detail)
    }

    await fetchAllStudents()

    setId('')
    setName('')
    setCourse('')
  }

  function editData(s) {
    //we cannot directly add s.id ... to value as this function does not have scope to the form so we will first assign this data to global variables id , course ,name then use them in input's value
    setEditId(s.id)//to pass id as path parameter in put method for updation
    setId(s.id)
    setName(s.name)
    setCourse(s.course)
    setIsEdit(true)

  }

  //student is a variable that will get data from api conventionally setStudents will be a function to manipulate
  // return statement is for html and css
  return (
    <div className='container'>
      <h1>Student Management System</h1>

      <form className='student-form' onSubmit={(event) => {
        event.preventDefault()
        submitForm()
      }}>
        <input type="number" placeholder='ID' value={id} onChange={saveId} />
        <input type="text" placeholder='Name' value={name} onChange={saveName}/>
        <input type="text" placeholder='Course' value={course} onChange={saveCourse}/>

        <button type="submit">
          {isEdit ? 'Update' : 'Submit'}
        </button>

      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {
            students.map((s) => {
              //onClick like eventhandling function take callback function so we take arrow function that calls another parameterized function
              return (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.course}</td>

                  <td>
                    <button type="button" className='edit-btn' onClick={()=>{editData(s)}}>
                      Edit
                    </button>
                  </td>

                  <td>
                    <button type="button" className='delete-btn' onClick={() => deleteData(s.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              )
            })
          }
        </tbody>
      </table>
    </div>
  );
}

export default App;
