{
    holidaysList.map((use) => {
      let dataArray = []
      return (
        <tr>
          {
            // getDays.map((day) => (
            use.leaves?.map((item, dataIndex) => {
              // userExists(item)
              return (
                dateIndexList.includes(item.day) ?
                  <OverlayTrigger
                    key={item.id}
                    placement={'top'}
                    overlay={
                      <Tooltip id={`tooltip-${item.type.name}`}>
                        <strong>{item.type.name}</strong>.
                      </Tooltip>
                    }
                  >
                    <td className="text-center" key={item.id} style={{ border: "1px solid lightGray", height: "40px" }}>
                      {/* <span className="tableDays text-black">{item.type?.name}</span> */}



                      {

                        console.log("item.type", item)


                        // dateIndexList.includes(item.day) ?
                        // <GiPalmTree color="green" />
                        //  : null
                      }
                    </td>
                  </OverlayTrigger>
                  :
                  <td className="text-center" key={dataIndex} style={{ border: "1px solid lightGray", height: "40px" }}>

                  </td>

              )

            })

          }

        </tr>
      )
    })
  }