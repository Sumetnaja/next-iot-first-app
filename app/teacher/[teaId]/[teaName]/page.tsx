import React from 'react'

interface PageParams{
    params:{
        teaId: string;
        teaName: string;
    }
}
 
export default async function Teacher({params}: PageParams) {
    //เอาข้อมูลที่ส่งมาเก็บในตัวแปรเพื่อใช้ใน Componant
    const {teaId, teaName} = await params;
  
    return (
    <>
      <h1 className='text-center font-bold'>Welcome to SAU</h1>
      <h3>
        ID: {teaId}
        <br/>
        Name: {teaName}
      </h3>
      <hr />
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Et eos, cupiditate voluptatem earum expedita voluptatibus harum non assumenda libero a!
      </p>
    </>
  )
}

    