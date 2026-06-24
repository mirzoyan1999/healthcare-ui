import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "@chakra-ui/react";
import { Link } from "react-router-dom";

function AppBreadcrumb({ items = [] }) {
  return (
    <Breadcrumb>
      {items.map((item, index) => (
        <BreadcrumbItem key={index} isCurrentPage={index === items.length - 1}>
          <BreadcrumbLink
            as={Link}
            to={item.path}
            fontFamily="'Work Sans', sans-serif"
            fontWeight="400"
            fontSize="18px"
            lineHeight="140%"
            color="#1F2B6C"
          >
            {item.label}
          </BreadcrumbLink>
        </BreadcrumbItem>
      ))}
    </Breadcrumb>
  );
}

export default AppBreadcrumb;
