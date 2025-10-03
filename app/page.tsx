import Head from "next/head";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProfileCard from "./components/ProfileCard";
import SkillsList from "./components/SkillsList";

export default function Home() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <Head>
        <title>My Profile</title>
      </Head>
      <Header />
      <ProfileCard />
      <SkillsList />
      <Footer />
    </div>
  );
}
