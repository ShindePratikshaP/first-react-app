
import { createRoot } from 'react-dom/client';
import "./index.css";

import micOn from "./mic-on.png";
import micOff from "./mic-off.png";

const ZoomMeeting = ({ title, totalStudents }) => {
  return (
    <div className="meeting-header">
      <h1>{title}</h1>
      <p>Total Students: {totalStudents}</p>
    </div>
  );
};

const MicState = ({ micState }) => {
  return (
    <img
      src={micState === "On" ? micOn : micOff}
      className="micState"
      alt={micState}
    />
  );
};


const StudentCard = ({name,batchNo,micState, avatarImg}) => {
    const avatarColors = ["#07d173ff","#55e2b3ff","#c223e2ff","#08afbbff","#720745ce","#5e6b17ff","#f03225ce"];
    const avatarColor =  avatarColors[Math.floor(Math.random() * (avatarColors.length))];
    return (
        <div className='student-card'>
            <div className='avatar' style={{backgroundColor: avatarImg ? "transparent" : avatarColor}}>
               {!avatarImg ? name[0]: null}

                {avatarImg ?(
                    <img src={avatarImg} className="avatar-img" alt={name}  />
                ) : null}
            
            </div>
            <div>
                <div className='name'>{name}</div>
                <div className='batch'>{batchNo}</div>
                <MicState micState={micState} />

            </div>
        </div>
    );

}

const root = createRoot(document.getElementById('root'));
 root.render(
        <>
        <ZoomMeeting title="Zoom Meeting" totalStudents={5} /> 
        <StudentCard name="Pratiksha" batchNo="ICP-12" micState="On"/>
        <StudentCard name="Nikita" batchNo="ICP-7" micState="Off" avatarImg="https://i.pravatar.cc/150?img=5"/>
        <StudentCard name="Ankita" batchNo="ICP-10" micState="Off"/>
        <StudentCard name="Karan" batchNo="ICP-9" micState="On" avatarImg="https://i.pravatar.cc/150?img=3"/>
        <StudentCard name="Janvi" batchNo="ICP-6" micState="On" />
        </>
    )

