import Profile from '../components/Profile';
import ButtonLink from '../components/ButtonLink';
import {JSX} from "react";
import {socialLinks} from "@/app/data/links";

export default function Home(): JSX.Element {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#FFF3D9] p-4">
            <main className="flex w-full flex-1 flex-col items-center justify-center space-y-8">
                <Profile />

                <div className="flex w-full flex-col items-center space-y-4">
                    {socialLinks.map((link) => (
                        <ButtonLink
                            key={link.id}
                            title={link.title}
                            url={link.url}
                            icon={link.icon}
                        />
                    ))}
                </div>
            </main>

            <footer className="w-full py-4 text-center">
                <p className="text-sm text-gray-400">
                    Powered by Saji Kitchen
                </p>
            </footer>
        </div>
    );
}