import React, { useEffect, useState } from "react";
import UserCard from "./DetailsCard";


const UserCardContainer = () => {
    return (
        <div className="container mx-auto flex justify-evenly mt-24">
            <UserCard count={800} icon="fas fa-users" text="آمار رشد کاربران" />
            <UserCard count={1000} icon="fas fa-user-plus" text="کاربر جدید" />
            <UserCard count={2000} icon="far fa-user" text="تعداد کاربر" />
            <UserCard count={90} icon="fas fa-user-times" text="سطح رضایت کاربران" />
        </div>
    );
};


export default UserCardContainer;
