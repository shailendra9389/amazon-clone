import Footer from "@/components/Footer";
import Header from "@/components/Header/Header";
import MenuSideBar from "@/components/Header/MenuSidebar";
import RegisterPage from "@/components/User/RegisterPage";

const Register = () => {
    const providers = [];
    
    return ( 
        <>
            <Header />
                <main className="bg-slate-100 w-full h-auto">
                    <RegisterPage providers={providers} />
                </main>
            <Footer />
            <MenuSideBar />
        </>
     );
}
 
export default Register;

export const getServerSideProps = async () => {
    return{
        props: {
            providers: []
        }
    }
}