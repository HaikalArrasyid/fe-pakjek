import Link from "next/link";
import { getCookies } from "../../../helper/cookies";

export interface ServiceResponse {
  success: boolean;
  message: string;
  data: ServiceType[];
  count: number;
}

export interface ServiceType {
  id: number;
  name: string;
  min_usage: number;
  max_usage: number;
  price: number;
  owner_token: string;
  createdAt: string;
  updatedAt: string;
}


async function getServices(): Promise<ServiceResponse> {
  try {
    const url = `${process.env.NEXT_PUBLIC_BASE_URL}/services`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "APP-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
        Authorization: `Bearer ${await getCookies("token")}`,
      }
    });



    const responseData: ServiceResponse = await response.json();
    if (!response.ok) {
      return {
        success: false,
        message: responseData.message || "Failed to fetch services",
        data: [],
        count: 0,
      };
    }
    return responseData;



  } catch (error) {
    return {
      success: false,
      message: "Failed to fetch services",
      data: [],
      count: 0,
    };
  }
}



export default async function ServicePage() {
  const { message, success, data, count } = await getServices();

    if (!success) {
      return (
        <div className="w-full p-3 bg-yellow-100 text-yellow-600 rounded-xl">
            <h1 className="font-bold text-xl">Warning</h1>
            <p>{message}</p>
        </div>
      );
    }

    return (
        <div className="w-full p-5">
            {
                count == 0 ? 
                <div className="w-full rounded p-5 bg-sky-200 text-sky-600 font-semibold">Sorry, there are no data to display.</div>:
                <div>
                    <table className="w-full ">
                        <thead>
                            <tr>
                                <th className="border border-gray-300 p-2">Name</th>
                                <th className="border border-gray-300 p-2">Min Usage</th>
                                <th className="border border-gray-300 p-2">Max Usage</th>
                                <th className="border border-gray-300 p-2">Price</th>
                                <th className="border border-gray-300 p-2">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map( service => (
                                <tr key={`KeyService${service.id}`}>
                                    <td className="border border-gray-300 p-2">{service.name}</td>
                                    <td className="border border-gray-300 p-2">{service.min_usage}</td>
                                    <td className="border border-gray-300 p-2">{service.max_usage}</td>
                                    <td className="border border-gray-300 p-2">{service.price}</td>
                                    <td className="p-2">
                                      <Link href={`/admin/services/${service.id}`}>
                                        <button type="button" className="bg-sky-500 text-white px-2 py-2 rounded-sm font-semibold cursor-pointer">Edit</button>
                                      </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            }
        </div>
    )
}
