import React, { useEffect } from 'react'
import { useState } from 'react'
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, } from '@mui/material'
import DropDownOA from '../../../../common/dropDownOA'
import '../../../../../css/partyMaster.scss'
import { columnDefsCorporateMatric, corporateRateMatrixTypeDrop, fields } from './constant'
const CorporateRateMatrixTable = (props) => {
  const { dataList, onDataChange, selConsignmentType } = props
  const [tableData, setTableData] = useState()
  const [data, setData] = useState([]);
  useEffect(() => {
    if (dataList?.length > 0) {
      setTableData(dataList)
      setData(dataList)
    }
    else {
      setTableData([])
      setData([])
    }
  }, [dataList])
  const formatData = () => {
    const formattedData = {
      ServiceTypeIDs: data.map(item => item.ServiceTypeID).join('^'),
    };
    fields.forEach(field => {
      formattedData[field.label] = data.map(item => item[field.valueKey]).join('^');
      formattedData[`${field.label}Type`] = data.map(item => item[field.key]).join('^');
    });
    return formattedData;
  };

  useEffect(() => {
    const formattedData = formatData();
    onDataChange(formattedData);
  }, [data]);
  const handleInputChange = (index, field, event) => {
    const newData = [...data];
    newData[index][field.valueKey] = event.target.value;
    setData(newData);
  };
  const handleDropdownChange = (index, field, value) => {
    const newData = [...data];
    newData[index][field.key] = value.id;
    setData(newData);
  };
  return (
    <>
      <TableContainer component={Paper} className="scrollBlue" style={{ maxHeight: '60vh', marginBottom: '5px' }}>
        <Table stickyHeader size="small" aria-label="a dense table" >
          <TableHead style={{ position: 'sticky', top: '0', zIndex: 2 }}>
            <TableRow>
              <TableCell colSpan={8} style={{ position:'sticky', left:  0 , zIndex: 3, backgroundColor: '#DAEDFE', minHeight: '36px', fontSize: '12px', fontWeight: '600', color: '#444',   }}>
                Consignment Type - {selConsignmentType?.SubType }
              </TableCell>
              <TableCell colSpan={8} style={{ backgroundColor: '#DAEDFE', minHeight: '36px', fontSize: '12px', fontWeight: '600', color: '#444',   }}>
               
              </TableCell>
            </TableRow>
            <TableRow key="foc-tbl-header" style={{ background: '#d9edff' }}>
              {columnDefsCorporateMatric.map((col, index) => (
                <TableCell
                  key={`TH-${index}`}
                  style={{
                    ...col.headerSx,
                    verticalAlign: 'top',
                    backgroundColor: index === 0 ? '#F5FAFE' : '#DAEDFE',
                    minHeight: '40px',
                    fontFamily: 'Roboto',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#444444',
                    position: index === 0 ? 'sticky' : 'static',  // Only apply sticky to the first column
                    left: index === 0 ? 0 : 'auto',  // Only apply left 0 to the first column
                    zIndex: index === 0 ? 2 : 1,  // Ensure the first column is above other cells
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    {col.headerName.split('\n').map((line, lineIndex) => (
                      <span key={`line-${lineIndex}`} style={{}}>
                        {line}
                      </span>
                    ))}
                  </div>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {tableData?.length > 0 ? (
              tableData?.map((val, index) => (
                <TableRow key={`DR-${index}`}>
                  <TableCell style={{ position: 'sticky', left: '0', backgroundColor: '#F5FAFE', zIndex: '1', minHeight: '36px', textAlign: 'left', fontSize: '12px', color: '#444' }}>
                    {val?.ServiceTypeID === 1 ? 'By Bus' : val?.ServiceTypeID === 2 ? 'By Cargo' : val?.ServiceTypeID === 3 ? 'By Express Cargo' : 'By Partner Cargo'}
                  </TableCell>
                  {fields.map((field, fieldIndex) => (
                    <TableCell key={`field-${fieldIndex}`} style={{ minHeight: '36px', textAlign: 'left', fontSize: '12px', color: '#444', padding: '6px 10px' }}>
                      <div className='corporateRateMatrix' style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <DropDownOA
                          id={`typeId${fieldIndex}`}
                          width="100%"
                          prevId={fieldIndex === 0 ? 'cmResetBtn' : `typeId${fieldIndex - 1}`}
                          nextId={fieldIndex === fields.length - 1 ? 'cmGoBtn' : `typeId${fieldIndex + 1}`}
                          searchPlaceholder="Search Unit"
                          data={corporateRateMatrixTypeDrop}
                          dataKey={`name`}
                          idKey={`id`}
                          defaultvalue={val[field.key] === 1 ? field.options[0] : val[field.key] === 2 ? field.options[1] : val[field.key] === 3 ? field.options[2] : field.options[0]}
                          portal={true}
                          noCross={true}
                          style={{ height: '20px' }}
                          onSelect={(value) => handleDropdownChange(index, field, value)}
                        />
                        <div className="filter-input" style={{ fontSize: '12px', justifyContent: 'space-between' }}>
                          <input
                            id={`filter-${index}-${fieldIndex}`}
                            className="field"
                            name="cancelSearchInput"
                            style={{ width: '100%', borderColor: '#a6a8ab', height: '28px' }}
                            defaultValue={val[field.valueKey]}
                            onChange={(event) => handleInputChange(index, field, event)}
                          />
                        </div>
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columnDefsCorporateMatric.length}
                  sx={{ minHeight: '36px', textAlign: 'center', fontSize: '14px', color: 'red' }}
                >
                  No Record Found For The Selected Filters
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  )
}

export default CorporateRateMatrixTable
