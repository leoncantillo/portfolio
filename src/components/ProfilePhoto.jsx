const ProfilePhoto = (prompts) => {
    return (
        <img
            className="profile-card__avatar"
            src={`${import.meta.env.BASE_URL}profile-photo.jpg`}
            alt="Fotografía de León Cantillo"
        />
    );
};

export default ProfilePhoto;