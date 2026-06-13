import React, { useState } from "react";
import { NavLink } from "react-router-dom";


const Sidebar = () => {

  const [open, setOpen] = useState(false);


  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin-dashboard",
      icon: "📊"
    },
    {
      name: "All Appointments",
      path: "/all-appointments",
      icon: "📅"
    },
    {
      name: "Add Doctor",
      path: "/add-doctor",
      icon: "➕"
    },
    {
      name: "Doctors List",
      path: "/doctor-list",
      icon: "👨‍⚕️"
    },
  ];


  return (

    <>

      {/* Mobile Menu Button */}

      <button
        onClick={()=>setOpen(!open)}
        className="
        md:hidden
        fixed
        top-20
        left-4
        z-50
        bg-blue-600
        text-white
        px-3
        py-2
        rounded-lg
        shadow
        "
      >
        ☰
      </button>



      {/* Overlay */}

      {
        open &&

        <div

        onClick={()=>setOpen(false)}

        className="
        fixed
        inset-0
        bg-black/30
        z-30
        md:hidden
        "

        />

      }



      {/* Sidebar */}

      <aside

      className={`
      
      fixed
      md:static
      top-0
      left-0
      z-40
      
      w-64
      min-h-screen
      
      bg-white
      border-r
      shadow-sm
      
      transform
      transition-transform
      duration-300
      ease-in-out
      
      ${
        open 
        ? "translate-x-0"
        : "-translate-x-full md:translate-x-0"
      }

      `}

      >


        <div className="p-5">


          <h2
          className="
          text-xl
          font-bold
          text-gray-800
          mb-8
          "
          >
            Admin Panel
          </h2>



          <nav className="space-y-2">


          {
            menuItems.map((item,index)=>(


              <NavLink

              key={index}

              to={item.path}

              onClick={()=>setOpen(false)}

              className={({isActive})=>

              `
              flex
              items-center
              gap-3
              
              px-4
              py-3
              
              rounded-lg
              
              text-sm
              font-medium
              
              transition-all
              duration-300
              
              hover:translate-x-1
              
              ${
                isActive

                ?

                `
                bg-blue-100
                text-blue-600
                shadow
                `

                :

                `
                text-gray-600
                hover:bg-gray-100
                `
              }

              `

              }

              >


              <span className="
              text-lg
              transition-transform
              duration-300
              hover:scale-125
              ">
                {item.icon}
              </span>


              {item.name}


              </NavLink>


            ))
          }


          </nav>


        </div>


      </aside>


    </>

  );
};


export default Sidebar;