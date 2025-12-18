"use client"
import Dashboard from "@/components/dashboard_components/dashboard"
import React from "react";

export default function DashboardPage() {
  // React.useEffect(() => {
  //
  //   if (!sessionStorage.getItem("user")) {
  //     fetch("/api/signin")
  //         .then(res => res.json())
  //         .then(data => {
  //             console.log(data)
  //           sessionStorage.setItem("user", btoa(encodeURIComponent(JSON.stringify(data))));
  //         });
  //   }
  // }, []);
  return <Dashboard />
}

