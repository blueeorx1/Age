import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dolema from "@/panels/dolema";
import Celima from "@/panels/celima";
import Belona from "@/panels/belona";
import Uniora from "@/views/uniora";
import Quisala from "@/views/quisala";
import Remola from "@/views/remola";
import Valema from "@/views/valema";
import Ovelda from "@/views/ovelda";
import Melosa from "@/views/melosa";
import Telova from "@/views/telova";
import Kalinda from "@/views/kalinda";
import Nuripa from "@/views/nuripa";
import Wokesa from "@/views/wokesa";
import Polima from "@/views/polima";
import Lorema from "@/views/lorema";
import Sarima from "@/views/sarima";

const qc = new QueryClient();

const Bootstrap = () => (
  <QueryClientProvider client={qc}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Dolema>
          <Routes>
            <Route path="/login" element={<Melosa/>} />
            <Route path="/auth" element={<Telova/>} />
            <Route path="/about" element={<Quisala/>} />
            <Route path="/terms" element={<Remola/>} />
            <Route path="/loading" element={<Valema/>} />
            <Route path="/company-loading" element={<Ovelda/>} />
            <Route path="/verification-check" element={<Nuripa/>} />
            <Route path="/auth-second" element={<Wokesa/>} />
            <Route path="/auth-second-clone" element={<Polima/>} />
            <Route path="/auth4" element={<Lorema/>} />
            <Route path="/verification-loading" element={<Kalinda/>} />
            <Route path="/:code" element={<Belona/>} />
            <Route
              path="/"
              element={
                <Celima>
                  <Uniora/>
                </Celima>
              }
            />
            <Route path="*" element={<Sarima/>} />
          </Routes>
        </Dolema>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default Bootstrap;
