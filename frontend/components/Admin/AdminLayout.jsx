import React from 'react';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import Users from './Users'
import AddProduct from './AddProduct';

function AdminLayout() {
  const [open, Setopen] = useState(false);
  return (
    <div className="flex flex-col lex-col h-full">
      {/* Header */}
      <header className="w-full h-[50px] bg-white text-black p-4 border-b border-gray-400 flex items-center ">
        <a
          className="md:hidden inline-flex  items-center justify-center rounded-md cursor-pointer border  border-transparent mr-2 text-black hover:border hover:border-amber-600 hover:text-amber-600   p-2"
          aria-label="Open Sidebar"
          onClick={() => {
            open ? Setopen(false) : Setopen(true);
          }}
        >
          <Menu className="h-5 w-5" />
        </a>
        <h2 className="text-xl font-bold hover:text-amber-600 transition-all m duration-300">
          Admin Panel
        </h2>
      </header>

      <div className="flex h-full">
        {/* Sidebar */}
        <div
          className={`fixed inset-y-0 left-0 z-40 w-64 transform transition-transform bg-gray-800 text-white shadow-lg md:relative md:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <nav className="mt-4">
            <X
              className="md:hidden h-6 w-6 cursor-pointer text-white absolute top-4 right-4"
              onClick={() => {
                open ? Setopen(false) : '';
              }}
            />
            <ul className="space-y-1 mt-15">
              <NavLink
                to={'/admin'}
                className="hover:text-amber-600  flex items-center px-4 py-3 text-sm hover:bg-gray-700 transition-colors"
                onClick={() => {
                  open ? Setopen(false) : '';
                }}
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                  />
                </svg>
                Dashboard
              </NavLink>

              <NavLink
                to={'/admin/All-products'}
                className="hover:text-amber-600 flex items-center px-4 py-3 text-sm hover:bg-gray-700 transition-colors"
                onClick={() => {
                  open ? Setopen(false) : '';
                }}
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                  />
                </svg>
                All Products
              </NavLink>

              <NavLink
                onClick={() => {
                  open ? Setopen(false) : '';
                }}
                to={'/admin/add-product'}
                className="hover:text-amber-600 flex items-center px-4 py-3 text-sm hover:bg-gray-700 transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span>Add Product</span>
              </NavLink>
              <NavLink
                onClick={() => {
                  open ? Setopen(false) : '';
                }}
                to={'/admin/add-category'}
                className="hover:text-amber-600 flex items-center px-4 py-3 text-sm hover:bg-gray-700 transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add Category
              </NavLink>

              <NavLink
                onClick={() => {
                  open ? Setopen(false) : '';
                }}
                to={'/admin/orders'}
                className="hover:text-amber-600 flex items-center px-4 py-3 text-sm hover:bg-gray-700 transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                Orders
              </NavLink>

              <NavLink
                onClick={() => {
                  open ? Setopen(false) : '';
                }}
                to={'/admin/users'}
                className=" hover:text-amber-600 flex items-center px-4 py-3 text-sm hover:bg-gray-700 transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
                Users
              </NavLink>

              <NavLink
                onClick={() => {
                  open ? Setopen(false) : '';
                }}
                to={'/admin'}
                className="hover:text-amber-600 flex items-center px-4 py-3 text-sm hover:bg-gray-700 transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Settings
              </NavLink>
            </ul>
          </nav>
        </div>
        <main className="flex-1 flex h-[calc(100vh-50px)] overflow-y-auto">
          <div className="p-2 w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
