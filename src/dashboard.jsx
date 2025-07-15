
import './styles.css'
import DashboardBanner from './component/dashboard_banner';
import CommonTitles from './component/common_title';
import CommonProgramsCard from './component/common_our_programs_card';



function Dashboard() {
    return (
        <main>
            <DashboardBanner />
            <CommonTitles title={"OUR VALUES"}
                description={"Guiding principles that shape our academic community and inspire excellence"} />
            <CommonTitles title={"OUR PROGRAMS"}
                description={"Not just any programs, we provide the excellent teaching-learning experience to "} />

           
            <div className='our-programs'>
                <CommonProgramsCard
                    title={"CSIT"}
                    description={"Not just any programs, we provide the excellent teaching-learning experience"}
                    imageUrl={"https://media.edusanjal.com/gallery/shikshyalaya_3.jpg"} />

                <CommonProgramsCard title={"BCA"}
                    description={"Guiding principles that shape our academic community and inspire excellence"}
                    imageUrl={"https://media.edusanjal.com/gallery/shikshyalaya_3.jpg"} />
            </div>
            

        </main>
    )
}


export default Dashboard;