import { UserProfile } from '@clerk/nextjs'
// only works if userProfileMode="navigation" userProfileUrl="/user-profile"
// needs css modifications as it breaks page width 
const UserProfilePage = () => <UserProfile />

export default UserProfilePage