import React, { useEffect, useState } from "react";
import UserCard from "./DetailsCard";


const UserCardContainer = () => {
    return (
        <div className="container mx-auto mt-24">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4">
            <UserCard count={800} icon="fas fa-users" text="آمار رشد کاربران" />
            <UserCard count={1000} icon="fas fa-user-plus" text="کاربر جدید" />
            <UserCard count={2000} icon="far fa-user" text="تعداد کاربر" />
            <UserCard count={90} icon="fas fa-user-times" text="سطح رضایت کاربران" />
        </div>
    </div>
    
    );
};


export default UserCardContainer;
