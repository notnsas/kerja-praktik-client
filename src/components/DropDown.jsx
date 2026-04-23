
import * as MT from "@material-tailwind/react";

const DropDown = (props) => {
  const usersArray = [
    {
      id: 1,
      name: "John Doe",
      imgUrl: "https://randomuser.me/api/portraits/men        /1.jpg",
    },
    {
      id: 2,
      name: "Jane Smith",
      imgUrl: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    {
      id: 3,
      name: "Alice Johnson",
      imgUrl: "https://randomuser.me/api/portraits/women/3.jpg",
    },
    {
      id: 4,
      name: "Bob Brown",
      imgUrl: "https://randomuser.me/api/portraits/men/4.jpg",
    },
  ]
  console.log(MT);

  return (
    <div></div>
    // <Menu>
    //   <MenuHandler>
    //     <Button>Menu</Button>
    //   </MenuHandler>
    //   <MenuList>
    //     <MenuItem>Menu Item 1</MenuItem>
    //     <MenuItem>Menu Item 2</MenuItem>
    //     <MenuItem>Menu Item 3</MenuItem>
    //   </MenuList>
    // </Menu>
  )
}

export default DropDown