export default function RegisterFrom() {
    return (
        <div className="mx-auto mx-w-md p-4 border">
       <div>
         <label >
                Email
                <input type="email"/>
            </label></div> 
            <div>
                 <label >
                Password
                <input type="password"/>
            </label></div>   
            <div>
                 <label >
                comfrom Password
                <input type="password"/>
            </label>
            </div>
            
            <button className=" bg-blue-500 text-lg"> Sign up</button>
        </div>
    );
}