import {Search,MoreHorizontal, ChevronLeft, ChevronsLeft, ChevronRight, ChevronsRight} from 'lucide-react'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import relativeTime from 'dayjs/plugin/relativeTime'
import { IconButton } from './icon-button'
import { Table } from './table/table'
import { TableHeader } from './table/table-header'
import { TableCell } from './table/table-cell'
import { TableRow } from './table/table-row'
import { useState, type ChangeEvent } from 'react'
import { attendees } from './data/attendees'

dayjs.extend(relativeTime)
dayjs.locale('pt-br')

export function AttendeeList() {
    const [search,setSearch] = useState('')
    const [page,setPage] = useState(1)

    const totalPages = Math.ceil(attendees.length / 10)

    function onSearchInputChanged(event: ChangeEvent<HTMLInputElement>) {
        setSearch(event.target.value)
    }

    function goToNextPage() {
        setPage(page + 1)
    }

    function restartToFirstPage() {
        setPage(1)
    }

    function goToPreviousPage() {
        setPage(page -1)
    }
    
    function goToLastPage() {
        setPage(totalPages)
    }

    return (
        <div className='flex flex-col gap-4'>
            <div>
                <div className="flex gap-3 items-center">
                    <h1 className="text-2xl font-bold">Participantes</h1>
                    <div className="px-3 w-72 py-1.5 border border-white/10  rounded-lg  flex items-center gap-3">
                        <Search className="size-4 text-emerald-300"/>
                        <input onChange={onSearchInputChanged} className="bg-transparent flex-1 outline-none h-auto border-0 p-0 text-sm ring-0" placeholder="buscar participante"/>
                    </div>
                    {search}
                </div>
            </div>

            <Table>
                <thead>         
                        <tr className='border-b border-white/10'>
                            <TableHeader style={{width: 48}}>
                                <input type="checkbox" className='size-4 appearance-none bg-black/20 rounded border border-white/10 checked:bg-emerald-500 checked:border-emerald-500 cursor-pointer checked:bg-[url("data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22white%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M12.207%204.793a1%201%200%20010%201.414l-5%205a1%201%200%2001-1.414%200l-2-2a1%201%200%20011.414-1.414L6.5%209.086l4.293-4.293a1%201%200%20011.414%200z%22%2F%3E%3C%2Fsvg%3E")] checked:bg-center checked:bg-no-repeat'  />
                            </TableHeader>
                            <TableHeader>Código</TableHeader>
                            <TableHeader>Participantes</TableHeader>
                            <TableHeader>Data de inscrição</TableHeader>
                            <TableHeader>Data de check-in</TableHeader>
                            <TableHeader style={{width: 48}}></TableHeader>
                        </tr>
                    </thead>
                    <tbody>
                        {attendees.slice(page * 10, (page + 1) * 10).map((attendee) => {
                            return (
                            <TableRow key={attendee.id}>
                                <TableCell>
                                    <input type="checkbox" className='size-4 appearance-none bg-black/20 rounded border border-white/10 checked:bg-emerald-500 checked:border-emerald-500 cursor-pointer checked:bg-[url("data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%2016%2016%22%20fill%3D%22white%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M12.207%204.793a1%201%200%20010%201.414l-5%205a1%201%200%2001-1.414%200l-2-2a1%201%200%20011.414-1.414L6.5%209.086l4.293-4.293a1%201%200%20011.414%200z%22%2F%3E%3C%2Fsvg%3E")] checked:bg-center checked:bg-no-repeat'  />
                                </TableCell>
                                <TableCell>{attendee.id}</TableCell>
                                <TableCell>
                                    <div className='flex flex-col gap-1'>
                                        <span className='font-semibold text-white'>{attendee.nome}</span>
                                        <span>{attendee.email}@gmail.com</span>
                                    </div>
                                </TableCell>
                                <TableCell>{dayjs().to(attendee.createdAt)}</TableCell>
                                <TableCell>{dayjs().to(attendee.checkedInAt)}</TableCell>
                                <TableCell>
                                    <IconButton transparent>
                                        <MoreHorizontal className='size-4'> </MoreHorizontal>
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                            )
                        })}
                    </tbody>
                    <tfoot>
                        <tr className='border-b border-white/10'>
                            <TableCell colSpan={3}>
                                Mostrando 10 de {attendees.length} participantes
                            </TableCell>
                            <TableCell className='text-right' colSpan={3}>

                                <div className='inline-flex items-center gap-8'>
                                    <span>Página {page} de {totalPages}</span>

                                    <div className='flex gap-1.5'>
                                        <IconButton onClick={restartToFirstPage} disabled={page === 1}>
                                            <ChevronsLeft className='size-4'> </ChevronsLeft>
                                        </IconButton>
                                        <IconButton onClick={goToPreviousPage} disabled={page === 1}>
                                            <ChevronLeft className='size-4'> </ChevronLeft>
                                        </IconButton>
                                        <IconButton onClick={goToNextPage} disabled={page === totalPages}>
                                            <ChevronRight className='size-4'> </ChevronRight>
                                        </IconButton>
                                        <IconButton onClick={goToLastPage} disabled={page === totalPages}>
                                            <ChevronsRight className='size-4'> </ChevronsRight>
                                        </IconButton>
                                    </div>
                                </div>
                            </TableCell>
                        </tr>
                    </tfoot>
                </Table>
                    
            </div>
    )
}