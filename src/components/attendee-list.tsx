import {Search,MoreHorizontal, ChevronLeft, ChevronsLeft, ChevronRight, ChevronsRight} from 'lucide-react'

export function AttendeeList() {
  return (
    <div className='flex flex-col gap-4'>
        <div>
            <div className="flex gap-3 items-center">
                <h1 className="text-2xl font-bold">Participantes</h1>
                <div className="px-3 w-72 py-1.5 border border-white/10  rounded-lg  flex items-center gap-3">
                    <Search className="size-4 text-emerald-300"/>
                    <input className="bg-transparent flex-1 outline-none h-auto border-0 p-0 text-sm ring-0" placeholder="buscar participante"/>
                </div>
            
            </div>
        </div>

    <div className="border border-white/10 rounded-lg ">
        <table className="w-full">
            <thead>         
                <tr className='border-b border-white/10'>
                    <th style={{width: 48}} className='py-3 px-4 text-semibold text-left'>
                        <input type="checkbox" className='size-4 appearance-none bg-black/20 rounded border border-white/10 checked:bg-emerald-500 checked:border-emerald-500 cursor-pointer checked:bg-[url("data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22white%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M12.207%204.793a1%201%200%20010%201.414l-5%205a1%201%200%2001-1.414%200l-2-2a1%201%200%20011.414-1.414L6.5%209.086l4.293-4.293a1%201%200%20011.414%200z%22%2F%3E%3C%2Fsvg%3E")] checked:bg-center checked:bg-no-repeat'  />
                    </th>
                    <th className='py-3 px-4 text-semibold text-left'>Código</th>
                    <th className='py-3 px-4 text-semibold text-left'>Participantes</th>
                    <th className='py-3 px-4 text-semibold text-left'>Data de inscrição</th>
                    <th className='py-3 px-4 text-semibold text-left'>Data de check-in</th>
                    <th style={{width: 48}} className='py-3 px-4 text-semibold text-left'></th>
                </tr>
            </thead>
            <tbody>
                {Array.from({length: 10}).map((_, i) => {
                    return (
                        <tr key={i} className='border-b border-white/10 hover:bg-white/5'>
                    <td className='py-3 px-4 text-sm text-zinc-300'>
                        <input type="checkbox" className='size-4 appearance-none bg-black/20 rounded border border-white/10 checked:bg-emerald-500 checked:border-emerald-500 cursor-pointer checked:bg-[url("data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22white%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M12.207%204.793a1%201%200%20010%201.414l-5%205a1%201%200%2001-1.414%200l-2-2a1%201%200%20011.414-1.414L6.5%209.086l4.293-4.293a1%201%200%20011.414%200z%22%2F%3E%3C%2Fsvg%3E")] checked:bg-center checked:bg-no-repeat'  />
                    </td>
                    <td className='py-3 px-4 text-sm text-zinc-300'>12383</td>
                    <td className='py-3 px-4 text-sm text-zinc-300'>
                        <div className='flex flex-col gap-1'>
                            <span className='font-semibold text-white'>Eduardo de Medeiros Diniz</span>
                            <span>Medeirosdinieduardo@gmail.com</span>
                        </div>
                    </td>
                    <td className='py-3 px-4 text-sm text-zinc-300'>7 dias atrás</td>
                    <td className='py-3 px-4 text-sm text-zinc-300'>3 dias atrás</td>
                    <td className='py-3 px-4 text-sm text-zinc-300'>
                        <button className='bg-black/20 border border-white/10 rounded-md p-1.5'>
                            <MoreHorizontal className='size-4'> </MoreHorizontal>
                        </button>
                    </td>
                </tr>
                    )
                })}
            </tbody>
            <tfoot>
                <tr className='border-b border-white/10'>
                    <td className='py-3 px-4 text-sm' colSpan={3}>
                        Mostrando 10 de 228 participantes
                    </td>
                    <td className='py-3 px-4 text-sm text-zinc-300 text-right' colSpan={3}>

                        <div className='inline-flex items-center gap-8'>
                            <span>Página 1 de 23</span>

                            <div className='flex gap-1.5'>
                                <button className='bg-white/10 border border-white/10 rounded-md p-1.5'>
                                    <ChevronsLeft className='size-4'> </ChevronsLeft>
                                </button>
                                <button className='bg-white/10 border border-white/10 rounded-md p-1.5'>
                                    <ChevronLeft className='size-4'> </ChevronLeft>
                                </button>
                                <button className='bg-white/10 border border-white/10 rounded-md p-1.5'>
                                    <ChevronRight className='size-4'> </ChevronRight>
                                </button>
                                <button className='bg-white/10 border border-white/10 rounded-md p-1.5'>
                                    <ChevronsRight className='size-4'> </ChevronsRight>
                                </button>
                            </div>
                        </div>
                    </td>
                </tr>
            </tfoot>
        </table>
    </div>
    
    </div>
    
  )
}