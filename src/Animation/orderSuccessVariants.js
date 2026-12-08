import {motion} from "framer-motion";
import { Opacity } from "lucide-react";

export const  containerVariant ={
hidden :{Opacity : 0},
visible: { 
    Opacity : 1,
    transition :
     {
        staggerChildren : 0.2,
        delayChildren : 0.2
    }
}
};

export const childrenVariant ={
    hidden :{Opacity : 0 , y : 15},
    visible :{
        Opacity :1,
        y :0 ,
        transition :{
            duriation : 0.5
        }
    }
};