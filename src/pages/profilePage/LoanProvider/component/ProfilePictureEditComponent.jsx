import { useEffect, useRef } from 'react';
import styles from './ProfilePictureEditComponent.module.css';
function ProfilePictureEditComponent({
  refForProfilePictureEditcontainer,
  uploadProfilePicture,
  setIsEditPrfoileComponentEnable,
  profilePictureForProfilePictureEdtiComponent,
  gender,
}) {
  const imageInputField = useRef(null);
  const reader = new FileReader();
  let proImage = undefined;

  function setImageToTheImgElement(e) {
    reader.readAsDataURL(e.target.files[0]);
    proImage = e.target.files[0];
  }

  reader.onload = (result) => {
    imageInputField.current.src = result.target.result;
  };

  const imageUploader = () => {
    if (proImage !== undefined) {
      setIsEditPrfoileComponentEnable(false);
      uploadProfilePicture(proImage);
    }
  };

  useEffect(() => {
    if (profilePictureForProfilePictureEdtiComponent) {
      imageInputField.current.src = URL.createObjectURL(
        profilePictureForProfilePictureEdtiComponent
      );
    } else {
      gender
        ? gender == 'Male'
          ? (imageInputField.current.src = '/icons/male-profile-icon.png')
          : (imageInputField.current.src = '/icons/female-profile-icon.png')
        : (imageInputField.current.src = '/icons/male-profile-icon.png');
    }
  }, [profilePictureForProfilePictureEdtiComponent]);

  return (
    <div
      className={styles.profileImageEditContainer}
      ref={refForProfilePictureEditcontainer}
    >
      <img alt='' className={styles.profilePicture} ref={imageInputField} />
      <input type='file' onChange={setImageToTheImgElement} id='fileInput' />
      <label for='fileInput' className={styles.fileLabel}>
        Browse File
      </label>
      <div className={styles.btnContainer}>
        <button className={styles.btnCommonStyle} onClick={imageUploader}>
          Upload Image
        </button>
        <button className={styles.btnCommonStyle}>Save Image</button>
      </div>
    </div>
  );
}

export default ProfilePictureEditComponent;
