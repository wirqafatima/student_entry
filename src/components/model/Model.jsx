import {updateStudents} from '../../store/slices/slice.student'
import React, { useEffect,useState} from 'react';
import Modal from "react-modal";
import {useDispatch} from "react-redux";

const customsStyles = {
        content: {
            top:"50%",
            left: "50%",
            right: "auto",
            bottom: "auto",
            marginRight: "50%",
            transform:"translate(-50%,-50%)",
            backgroundColor:"#ffffff",
            padding: "30px",
            borderRadius:"10px",
            width: "600px",
            maxWidth:"95vw",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        },
    };

const Model = ({modalIsOpen,setIsOpen,student}) => {
    const dispatch = useDispatch();
let subtitle;
    const[name,setName]=useState('');
    const[roll,setRoll]=useState('');
    const[grade,setGrade]=useState('');
    const[age,setAge]=useState('');
    const[address,setAddress]=useState('');

useEffect(() => {
    if(student) {
        setName(student.name);
        setRoll(student.roll);
        setAge(student.age);
        setGrade(student.grade);
        setAddress(student.address);


    }
},[student])

const handleSubmit = () => {
    let data = {
     
     id:student.id,
        name,
    roll,
    grade,
    age,
    address,
        timestamp: new Date().toLocaleDateString(),
    };
    dispatch(updateStudents(data));
    closeModal();
};

    function afterOpenModal() {
        subtitle.style.color = "#f000";
    }

const closeModal = () => {
    setIsOpen(false);
    };

return (
   <Modal
    isOpen={modalIsOpen}
    onAfterOpen={afterOpenModal}
    onRequestClose={closeModal}
    style={customsStyles}
    contentLabel="Example Modal" 
   >
<h2 className="text-xl font-bold mb-4 text-black-500" ref={_subtitle=>(subtitle=_subtitle)}>Update Student</h2>
<div className="flex items-center gap-3 mt-4">
<input type= "text"
        value={name}
        onChange={(e)=>setName(e.target.value)}className='border px-3 py-2 rounded-md outline-none w-full'/>

        <input type= "number"
        value= {age}
        onChange={(e) =>setAge(e.target.value)} className="border px-3 py-2 rounded-md outline-none w-full"/>

        <input type= "number"
        value= {roll}
        onChange={(e) =>setRoll(e.target.value)} className="border px-3 py-2 rounded-md outline-none w-full"/>
        <input type= "text"
        value= {address}
        onChange={(e) =>setAddress(e.target.value)} className="border px-3 py-2 rounded-md outline-none w-full"/>
        <input type= "text"
        value= {grade}
        onChange={(e) =>setGrade(e.target.value)} className="border px-3 py-2 rounded-md outline-none w-full"/>

        <button 
        onClick={handleSubmit}
         className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md'>Update</button>
         </div>


   </Modal>
);
};

export default  Model;