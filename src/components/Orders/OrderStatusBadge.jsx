import {
    CheckCircle2,
    Truck,
    Clock,
    XCircle,
    Package,
    ShoppingBag
} from "lucide-react";

const statusConfig = {
    Placed:{
        icon:ShoppingBag,
        className:"bg-[#FCE9DF] text-[#BD5D3C]"
    },

    Delivered : {
        icon : CheckCircle2,
        className :"bg-[#DCFCE7] text-[#166534]"
    },
    Shipped: {
        icon : Truck,
        className:" bg-[#DBEAFE] text-[#1D4ED8]"
    },
    Processing: {
        icon: Clock,
        className: "bg-[#FEF0D5] text-[#B45309]"
    },
    Cancelled: {
        icon: XCircle,
        className:"bg-[#FEE2E2] text-[#B91C1C]"
    }
};

const StatusBadge = ({status})=>{
    const config = statusConfig[status];
    if(!config) return null;

    const Icon = config.icon;

    return (
        <span className={`inline-flex items-center gap-2 px-5 py-1.5 rounded-full text-sm font-semibold ${config.className}`}>
            <Icon size={16}/>
            {status}
            </span>
    );
};

export default StatusBadge;