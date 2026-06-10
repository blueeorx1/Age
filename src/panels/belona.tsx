import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Uniora from "@/views/uniora";
import Sarima from "@/views/sarima";

const GATE_FLAG = 'site_access_granted';
const FLOW_TYPE_KEY = 'site_flow_type';
const ENTRY_CODE_KEY = 'site_entry_code';
const CODE_PATTERN_4 = /^\d{4}$/;
const CODE_PATTERN_3 = /^\d{3}$/;

const Belona = () => {
  const { code } = useParams<{ code: string }>();
  const is4digit = code ? CODE_PATTERN_4.test(code) : false;
  const is3digit = code ? CODE_PATTERN_3.test(code) : false;
  const validCode = is4digit || is3digit;

  useEffect(() => {
    if (validCode && code) {
      sessionStorage.setItem(GATE_FLAG, 'true');
      sessionStorage.setItem(FLOW_TYPE_KEY, is3digit ? '3digit' : '4digit');
      sessionStorage.setItem(ENTRY_CODE_KEY, code);
    }
  }, [validCode]);

  if (validCode) return <Uniora/>;
  return <Sarima/>;
};

export default Belona;
