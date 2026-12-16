import { X, Egg, RefreshCcw, Film } from "lucide-react";

interface EasterEggModalProps {
  isOpen: boolean;
  onClose: () => void;
  movieTitle: string;
  movieYear: string;
  facts: string[];       
  isFetching: boolean;
  isError:boolean
  onRefresh: () => void;
}

export function EasterEggModal({
  isOpen, onClose, movieTitle, movieYear, facts,isError, isFetching, onRefresh,
}: EasterEggModalProps) {

  console.log(isOpen)
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-6">
      <div className="w-full max-w-[460px] bg-[#0f0d1a] border border-purple-500/20 rounded-2xl max-h-[90vh] overflow-y-auto">

        
        <div className="flex items-center justify-between px-6 py-4 border-b border-purple-500/10">
          <div className="flex items-center gap-3">
            <div className="w-[34px] h-[34px] rounded-[10px] bg-purple-500/15 border border-purple-500/30 flex items-center justify-center">
              <Egg size={16} className="text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-white/90">Easter eggs &amp; fun facts</p>
              <p className="text-xs text-white/30">{movieTitle} · {movieYear}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/35 hover:bg-white/10 hover:text-white/60 transition-all"
          >
            <X size={14} />
          </button>
        </div>

        
        <div className="px-6 py-4 flex flex-col gap-2.5">
           {isError && (
  <div className="mt-3 flex items-center gap-2 text-sm text-red-400">
    Error in fetching facts
  </div>
)}
          {isFetching ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-14 rounded-xl bg-white/[0.03] border border-purple-500/10 animate-pulse" />
            ))
          ) : (
            facts.length!==0 ? (facts.map((fact, i) => {
              console.log(fact)
              // const emoji = fact.match(/^\p{Emoji}/u)?.[0] ?? "✨";
              // const text = fact.replace(/^\p{Emoji}\s*/u, "");
              // console.log(emoji,text)
              return (
                <div key={i} className="flex gap-3 items-start bg-white/[0.03] hover:bg-purple-500/[0.07] border border-purple-500/10 hover:border-purple-500/22 rounded-xl px-3.5 py-3 transition-all">
                  {/* <span className="text-lg leading-snug">{emoji}</span>
                  <p className="text-[13px] leading-relaxed text-white/55 m-0">{text}</p> */}
                  <p>{fact}</p>
                  <br/>
                </div>
              );
            })
              
            )
            :(
              <div className="flex gap-3 items-start bg-white/[0.03] hover:bg-purple-500/[0.07] border border-purple-500/10 hover:border-purple-500/22 rounded-xl px-3.5 py-3 transition-all">
                  
                  <p className="text-[13px] leading-relaxed text-white/55 m-0">No Facts available for now</p>
                </div>
            ))
          }
        </div>

        
        <div className="flex items-center justify-between px-6 py-3 border-t border-purple-500/8">
          <span className="flex items-center gap-1.5 text-xs text-white/25">
            <Film size={13} />
            {facts.length} facts found
          </span>
          <button
            onClick={onRefresh}
            className="flex items-center gap-1.5 bg-purple-500/12 hover:bg-purple-500/22 border border-purple-500/28 rounded-lg px-3 py-1.5 text-xs font-medium text-purple-400 transition-all"
          >
            <div className={isFetching ? 'animate-spin' : ''}>
    <RefreshCcw size={12} />
  </div>
        
            Refresh
          </button>
        </div>

      </div>
    </div>
  );
}