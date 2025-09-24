import Image from 'next/image';
import {JSX} from "react";

const Profile = (): JSX.Element => {
    return (
        <div className="flex flex-col items-center space-y-4 text-center">
            <Image
                src="/saji_kitchen.png"
                alt="Saji Kitchen Logo"
                width={100}
                height={100}
                className="rounded-full border-4 border-white shadow-lg"
                priority
            />
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Saji Kitchen</h1>
                <p className="text-md text-[#940303]">Meaty, Creamy, Umami</p>
            </div>
        </div>
    );
};

export default Profile;