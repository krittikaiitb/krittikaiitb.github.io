import Link from 'next/link';
import React,{useState} from "react";
import VideoModalBox, {VideoNumProps} from '../../../src/modals/ksp_video_modal';

interface OneProps{
    name: string,
    link: string,
    img?: string,
}

var resources:OneProps[] = [
    {name: "Agentic AI Systems for Hypothesis Generation in Astronomy", img: `/img/ksp/AI.png`, link: `/KSPReports/2026/Agentic AI Systems/KSP_End_term_Report.pdf`}
]

function OneCard({name, link, img="/img/team/default_profile.png"}: OneProps){
    return(
      <div className="w-100 mb-4">
        <Link href={link} target="_blank" className="text-decoration-none text-reset">
            <div className="card border-0 shadow bg-light h-100 flex-row mx-auto" style={{width:"90%"}}>
                <img src={img} className="card-img-top" alt="..." style={{width:"18%",objectFit:"cover"}}/>
                <div className="card-body d-flex justify-content-center align-items-center">
                    <h5 className="card-title mb-0">{name}</h5>
                </div>
            </div>
        </Link>
      </div>
    )
}

var nums:VideoNumProps[] = [

    {name: "Exploring Curved Spacetime: 3+1 Formalism and Numerical Relativity",
    img:`/img/ksp/gwaves.png`,
    videos:[
        {name:"Adhiraj's",link:`https://drive.google.com/open?id=1OoDqdcRWyDgd-5HsQEFN8FUG7dh66Nzx&authuser=0`,img:`/img/ksp/3p12.png`},
        {name:"Trishanjit's",link:`https://drive.google.com/file/d/1JF9QGVW8BuO1M84evB3vRTDyGnnANMza/view`,img:`/img/ksp/3p11.png`}
    ],
    members:[
        {name:"Adhiraj" ,pdf:`/KSPReports/2026/Exploring Curved Spacetime/Adhiraj.pdf`},
        {name:"Trishanjit" ,pdf:`/KSPReports/2026/Exploring Curved Spacetime/Trishanjit.pdf`}
    ]},
    {name: "Simulating Geodesics in Manim",
    img:`/img/ksp/sgm.png`,
    videos:[
        {name:"Aditya's",link:`https://drive.google.com/file/d/1E4oFMgDaXgm9Xb5V8XN3UpNxHwwxLbI7/view`,img:`/img/ksp/sgm1.png`},
        {name:"Srinath's",link:`https://drive.google.com/file/d/1-I06xqMo1s45RMfgIxkigc40QshfTxP9/view`,img:`/img/ksp/sgm2.png`}
    ],
    members:[
        {name:"Aditya" ,pdf:`/KSPReports/2026/Simulating Geodesics/Aditya.pdf`},
        {name:"Anas" ,pdf:`/KSPReports/2026/Simulating Geodesics/Anas.pdf`},
        {name:"Srinath" ,pdf:`/KSPReports/2026/Simulating Geodesics/Srinath.pdf`}
    ]},
    {name: "From pixels to physics - study of Gamma-Ray Burst Afterglows",
    img:`/img/ksp/grb.png`,
    videos:[
        {name:"GRB Afterglows group",link:`https://drive.google.com/file/d/1aXibQliPsE3JCtztHTt8GHFvJiJDd_Jo/view?usp=drive_link`,img:`/img/ksp/grb_thumbnail.png`}
    ],
    members:[
        {name:"Aayush" ,pdf:`/KSPReports/2026/GRB Afterglows/Aayush.pdf`},
        {name:"Madhyansh" ,pdf:`/KSPReports/2026/GRB Afterglows/Madhyansh.pdf`},
        {name:"Tanvi" ,pdf:`/KSPReports/2026/GRB Afterglows/Tanvi.pdf`}
    ]},
    {name: "Multiwavelength Analysis of X-Ray Outbursts",
    img:`/img/ksp/mwa.png`,
    videos:[
        {name:"Multiwavelength Analysis group",link:`https://drive.google.com/file/d/1IAKcUYGr0JuKJSisO5RW4nF3gXKazjzB/view`,img:`/img/ksp/mwa_thumbnail.png`}
    ],
    members:[
        {name:"Abhineet" ,pdf:`/KSPReports/2026/Multiwavelength Analysis of X-Ray Outbursts/Abhineet.pdf`},
        {name:"Aditya" ,pdf:`/KSPReports/2026/Multiwavelength Analysis of X-Ray Outbursts/Aditya.pdf`},
        {name:"Nahid" ,pdf:`/KSPReports/2026/Multiwavelength Analysis of X-Ray Outbursts/Nahid.pdf`},
        {name:"Priyanshu" ,pdf:`/KSPReports/2026/Multiwavelength Analysis of X-Ray Outbursts/Priyanshu.pdf`},
        {name:"Samiul" ,pdf:`/KSPReports/2026/Multiwavelength Analysis of X-Ray Outbursts/Samiul.pdf`},
        {name:"Sthiti" ,pdf:`/KSPReports/2026/Multiwavelength Analysis of X-Ray Outbursts/Sthiti.pdf`},
        {name:"Vidhi" ,pdf:`/KSPReports/2026/Multiwavelength Analysis of X-Ray Outbursts/Vidhi.pdf`}
    ]},
    {name: "Ripple in the Dark: Characterizing Stellar streams as Dark Matter Substructure Probe",
    img:`/img/ksp/rpd.png`,
    videos:[
        {name:"Rudraksh's",link:`https://drive.google.com/open?id=1iHCeTo_QJZvXXPz-D0IDKGz-Hwv2cLM4&authuser=0`,img:`/img/ksp/rpd1.png`}
    ],
    members:[
        {name:"Rudraksh" ,pdf:`/KSPReports/2026/Ripple in the Dark/Rudraksh.pdf`},
        {name:"Rutvik" ,pdf:`/KSPReports/2026/Ripple in the Dark/Rutvik.pdf`},
        {name:"Sarvottam", pdf:`https://github.com/sarvottamchaturvedi/KSP2026-Sarvottam_Dutt_Chaturvedi`},
        {name:"Saswata" ,pdf:`/KSPReports/2026/Ripple in the Dark/Saswata.pdf`}
    ]},
    {name: "Long Period Transients and Emmission Mechanisms",
    img:`/img/ksp/lpt.png`,
    videos:[],
    members:[
        {name:"Parth and Aadisree" ,pdf:`/KSPReports/2026/LPTs and Emmission Mechanisms/parth_and_aadisree.pdf`},
        {name:"Rudra" ,pdf:`/KSPReports/2026/LPTs and Emmission Mechanisms/Rudra.pdf`}
    ]}
]

interface NumCardProps extends VideoNumProps{
    onClick:()=>void;
}

function NumCard({name, img="/img/team/default_profile.png", onClick, }: NumCardProps){
    return(
        <div className="w-100 mb-4">
            <div onClick={onClick} className="card border-0 shadow bg-light h-100 flex-row mx-auto" style={{cursor:"pointer",width:"90%"}}>
                <img src={img} className="card-img-top" alt="..." style={{width:"18%",objectFit:"cover"}}></img>
                <div className="card-body d-flex text-center justify-content-center align-items-center">
                    <h5 className="card-title mb-0">{name}</h5>
                </div>
            </div>
        </div>
    )
}

export default function Six() {

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selected, setSelected] = useState<VideoNumProps | null>(null);
    
    const handleOpenModal = (num: VideoNumProps) => {setSelected(num); setIsModalVisible(true);};
    const handleCloseModal = () => {setSelected(null); setIsModalVisible(false);};

    return(
        <>
        {isModalVisible && selected && (<VideoModalBox num={selected} onClose={handleCloseModal}/>)}

        <div>
            <div className="mt-4" style={{maxWidth: "50rem", margin: "3rem auto 1rem", paddingLeft:"20px", paddingRight:"20px"}}>
                <h1 style={{textAlign:"center"}}><b>KSP 7.0</b></h1>
                <p>Now in it's seventh year, KSP has had a collection of engaging projects. Checkout the final video submissions for a quick summary: </p>
            </div>

            <div className="mt-4">
                <div className="card shadow-lg container mt-4 mb-4 aboutCard">
                    <p className="display-4 pt-2 pb-2 text-center">2026</p>
                    <div className="container">
                        <div className="row justify-content-center">
                            {nums.map((num, key) => <NumCard key={key} {...num} onClick={() => handleOpenModal(num)}></NumCard>)}
                            {resources.map((one, key) => <OneCard name={one.name} link={one.link} img={one.img} key={key}></OneCard>)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}
