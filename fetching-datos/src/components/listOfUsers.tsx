import { SORTBY, type User } from "../types.d"

interface Props {
    users : User[],
    colors : boolean,
    deleteUsers : (id : string) => void,
    changeSorting : (sort : SORTBY) => void
}


export const ListOfUsers = ({ users ,colors, deleteUsers, changeSorting } : Props) => {

    

    return (
        <>
       <table style={{width : '100%'}}>
        <thead>
  <tr>
    <th>Picture</th>
    <th onClick={() => changeSorting(SORTBY.NAME)}>Name</th>
    <th onClick={() => changeSorting(SORTBY.LAST)}>Last</th>
    <th onClick={() => changeSorting(SORTBY.COUNTRY)}>Country</th>
    <th >Acciones</th>
  </tr>

        </thead>
  <tbody className={colors ? 'table--showColors' : ''}>
  {users.map((items, _) =>(
    <tr key={items.login.uuid}>
        <th>
            <img src={items.picture.thumbnail}  />
        </th>
        <th>
            {items.name.first}
        </th>
        <th>
            {items.name.last}
        </th>
        <th>
            {items.location.country}
        </th>
        <th>
            <button onClick={() => deleteUsers(items.login.uuid)}>Delete</button>
        </th>
    </tr>

  ))}
  </tbody>
</table>
        </>
    )
}