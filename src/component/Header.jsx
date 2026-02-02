import React from 'react'

const NavLinks=[

    {
        title:"About",
        url:"/about"

    },
    {
title:"Room&Suites",
url:"/room&suites"
    },
    {
        title:"Services",
        url:"/services"

    },
    {

        title:"Home",
        url: "/home"
    },
    {
        title:"Contact",
        url:"/contact"

    }
]

function Header() {
    return (
        <div className='flex justify-center items-center gap-6 bg-green-700 '>
        {NavLinks.map((el, indx) =>(
            <a href={el.url} key={indx} className='text-2xl'>{el.title}</a>
            ))}
        </div>

    )
}
export default Header;
