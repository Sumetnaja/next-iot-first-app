import React from 'react'

interface PageParams{
    params:{
        stdId: string;
    }
}
 
export default async function Student({params}: PageParams) {
    //เอาข้อมูลที่ส่งมาเก็บในตัวแปรเพื่อใช้ใน Componant
    const {stdId} = await params;
  
    return (
    <>
      <h1 className='text-center font-bold'>Welcome to SAU</h1>
      <h3>
        ID: {stdId}
      </h3>
      <hr />
      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Et eos, cupiditate voluptatem earum expedita voluptatibus harum non assumenda libero a!
      </p>
    </>
  )
}

    