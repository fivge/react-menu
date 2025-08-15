import bookmarks from "./bookmarks.json";

import type { MenuProps } from "antd";
import { BookmarkTreeNode } from "./bookmark";

type MenuItem = Required<MenuProps>["items"][number];

// const items: MenuItem[] = [
//   {
//     key: "1",
//     // icon: <MailOutlined />,
//     label: "Navigation One",
//     children: [
//       { key: "11", label: "Option 1" },
//       { key: "12", label: "Option 2" },
//       { key: "13", label: "Option 3" },
//       { key: "14", label: "Option 4" },
//     ],
//   },
//   {
//     key: "2",
//     // icon: <AppstoreOutlined />,
//     label: "Navigation Two",
//     children: [
//       { key: "21", label: "Option 1" },
//       { key: "22", label: "Option 2" },
//       {
//         key: "23",
//         label: "Submenu",
//         children: [
//           { key: "231", label: "Option 1" },
//           { key: "232", label: "Option 2" },
//           { key: "233", label: "Option 3" },
//         ],
//       },
//       {
//         key: "24",
//         label: "Submenu 2",
//         children: [
//           { key: "241", label: "Option 1" },
//           { key: "242", label: "Option 2" },
//           { key: "243", label: "Option 3" },
//         ],
//       },
//     ],
//   },
//   {
//     key: "3",
//     // icon: <SettingOutlined />,
//     label: "Navigation Three",
//     children: [
//       { key: "31", label: "Option 1" },
//       { key: "32", label: "Option 2" },
//       { key: "33", label: "Option 3" },
//       { key: "34", label: "Option 4" },
//     ],
//   },
// ];

const IndexService = {
  init: () => {
    const menus: MenuItem[] = (bookmarks as BookmarkTreeNode[]).map(
      (bookmark) => IndexService.bookmarkToMenu(bookmark)
    );

    const list = IndexService.bookmarksToArray(bookmarks as BookmarkTreeNode[]);

    const set = [...new Set(list.map((i) => i.id))];

    return { menus, list, set };
  },
  bookmarkToMenu: (bookmark: BookmarkTreeNode): MenuItem => {
    const menuItem: MenuItem = {
      key: bookmark.id,
      label: bookmark.title || "_",
      bookmark: { ...bookmark, children: undefined },
      //   children
      //   icon: bookmark.type === "bookmark" ? <MailOutlined /> : <AppstoreOutlined />,
    };

    if (bookmark.children && bookmark.children.length > 0) {
      menuItem!.children = bookmark.children.map((i) =>
        IndexService.bookmarkToMenu(i)
      );
    }

    return menuItem;
  },
  bookmarksToArray: (tree: BookmarkTreeNode[]) => {
    const result: BookmarkTreeNode[] = [];
    const stack: BookmarkTreeNode[] = [...tree];

    while (stack.length > 0) {
      const node = stack.pop()!;
      const { children, ...rest } = node;
      result.push(rest);
      if (children && children.length > 0) {
        stack.push(...children);
      }
    }

    return result;
  },
  getItemsByParentId: (parentId: string | null, items: BookmarkTreeNode[]) => {
    if (!parentId) {
      return [];
    }
    return items.filter((item) => item.parentId === parentId);
  },
};

export default IndexService;
