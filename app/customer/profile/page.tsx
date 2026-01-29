import { getCookies } from "@/helper/cookies";

export interface ResponseCustomerProfile {
  success: boolean
  message: string
  data: Customer
}

export interface Customer {
  id: number
  user_id: number
  customer_number: string
  name: string
  phone: string
  address: string
  service_id: number
  owner_token: string
  createdAt: string
  updatedAt: string
  user: User
}

export interface User {
  id: number
  username: string
  password: string
  role: string
  owner_token: string
  createdAt: string
  updatedAt: string
}

async function getCustomerProfile(): Promise<Customer | null> {
  try {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/customers/me`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
        Authorization: `Bearer ${await getCookies("token")}`,
      },
    });

    const responseData: ResponseCustomerProfile = await response.json();
    if (!response.ok) {
      return null;
    }
    return responseData.data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export default async function ProfilePage() {
  const customerProfile = await getCustomerProfile();
  if (customerProfile == null) {
    return (
      <div className="w-full p-3 bg-slate-50">
        Sorry, customer profile does not exist, you have to sign in first.
      </div>
    );
  }
  return (
    <div className="w-full p-5">
        <div className="w-full rounded bg-blue-50 p-3">
            <h1 className="font-bold text-blue-500 text-xl">Admin Profile</h1>
            <table >
                <tbody>
                    <tr>
                        <td className="font-bold p-1">Name:</td>
                        <td className="p-1">{customerProfile.name}</td>
                    </tr>
                    <tr>
                        <td className="font-bold p-1">Phone:</td>
                        <td className="p-1">{customerProfile.phone}</td>
                    </tr>
                    <tr>
                        <td className="font-bold p-1">Username:</td>
                        <td className="p-1">{customerProfile.user.username}</td>
                    </tr>
                    <tr>
                        <td className="font-bold p-1">Role:</td>
                        <td className="p-1">{customerProfile.user.role}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
  )
}
