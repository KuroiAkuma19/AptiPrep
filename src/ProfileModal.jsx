import { useEffect, useRef, useState } from 'react'
import { AVATARS, exportAllProfilesJson, exportProfileJson, parseImportedJson, profileSummary } from './utils/profiles.js'

export default function ProfileModal({
  open,
  onClose,
  store,
  fileSync,
  onSwitch,
  onCreate,
  onRename,
  onDelete,
  onImportProfile,
  onImportStore
}) {
  const dlgRef = useRef(null)
  const nameInputRef = useRef(null)
  const fileInputRef = useRef(null)

  const [newName, setNewName] = useState('')
  const [newGoal, setNewGoal] = useState('')
  const [newAvatar, setNewAvatar] = useState('🎓')
  const [nameTouched, setNameTouched] = useState(false)
  const [nameErr, setNameErr] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [statusMsg, setStatusMsg] = useState('')

  // Open/close native modal dialog
  useEffect(() => {
    const dlg = dlgRef.current
    if (!dlg) return
    if (open && !dlg.open) {
      setStatusMsg('')
      setConfirmDeleteId(null)
      setEditingId(null)
      dlg.showModal()
    } else if (!open && dlg.open) {
      dlg.close()
    }
  }, [open])

  // Sync React state when browser closes dialog via Esc or backdrop click
  useEffect(() => {
    const dlg = dlgRef.current
    if (!dlg) return
    const handleClose = () => {
      dlg.returnValue = ''
      if (open) onClose()
    }
    dlg.addEventListener('close', handleClose)

    // Fallback light-dismiss for browsers without <dialog closedby="any"> (e.g. Safari)
    let cleanupFallback
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = e => {
        const r = dlg.getBoundingClientRect()
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      }
      let pressedOutside = false
      const onDown = e => {
        pressedOutside = outside(e)
      }
      const onUp = e => {
        if (pressedOutside && outside(e)) dlg.close()
      }
      dlg.addEventListener('pointerdown', onDown)
      dlg.addEventListener('pointerup', onUp)
      cleanupFallback = () => {
        dlg.removeEventListener('pointerdown', onDown)
        dlg.removeEventListener('pointerup', onUp)
      }
    }

    return () => {
      dlg.removeEventListener('close', handleClose)
      if (cleanupFallback) cleanupFallback()
    }
  }, [open, onClose])

  const profiles = Object.values(store.profiles)
  const active = store.profiles[store.activeId]

  const validateName = val => {
    const trimmed = val.trim()
    if (!trimmed) return 'Please enter a profile name.'
    if (trimmed.length < 2) return 'Profile name must be at least 2 characters.'
    return ''
  }

  const handleCreate = e => {
    e.preventDefault()
    const err = validateName(newName)
    if (err) {
      setNameErr(err)
      setNameTouched(true)
      nameInputRef.current?.focus()
      return
    }
    const createdName = newName.trim()
    onCreate({ name: createdName, goal: newGoal, avatar: newAvatar })
    setNewName('')
    setNewGoal('')
    setNewAvatar('🎓')
    setNameTouched(false)
    setNameErr('')
    setStatusMsg(`Created and switched to profile "${createdName}".`)
  }

  const handleRenameSubmit = (e, id) => {
    e.preventDefault()
    const trimmed = editName.trim()
    if (trimmed.length < 2) return
    onRename(id, trimmed)
    setEditingId(null)
    setStatusMsg(`Renamed profile to "${trimmed}".`)
  }

  const handleFileChange = async e => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const text = await file.text()
      const parsed = parseImportedJson(text)
      if (parsed.kind === 'store') {
        onImportStore(parsed.store)
        setStatusMsg(`Imported ${Object.keys(parsed.store.profiles).length} profile(s) from ${file.name}.`)
      } else {
        onImportProfile(parsed.profile)
        setStatusMsg(`Imported profile "${parsed.profile.name}" from ${file.name}.`)
      }
    } catch (err) {
      setStatusMsg(`Import failed: ${err?.message || 'Invalid JSON file.'}`)
    }
  }

  return (
    <dialog ref={dlgRef} closedby="any" className="modal" aria-labelledby="profile-dialog-title">
      <div className="modal-head">
        <div>
          <h1 id="profile-dialog-title" className="modal-title">
            Profiles &amp; JSON Progress
          </h1>
          <small className="mu">
            {fileSync
              ? '📁 Auto-saving locally to data/profiles.json'
              : '💾 Saved in browser · export/import .json files anytime'}
          </small>
        </div>
        <button type="button" className="btn g sm" onClick={onClose} aria-label="Close profiles dialog">
          ✕
        </button>
      </div>

      {statusMsg && (
        <div className="ex" role="status" aria-live="polite" style={{ marginBottom: 10 }}>
          {statusMsg}
        </div>
      )}

      <section aria-labelledby="switch-heading">
        <h2 id="switch-heading" className="subh">
          Your profiles ({profiles.length})
        </h2>
        <div className="plist">
          {profiles.map(p => {
            const sum = profileSummary(p)
            const isActive = p.id === store.activeId
            const isEditing = editingId === p.id
            const isConfirmDelete = confirmDeleteId === p.id

            return (
              <div key={p.id} className={'pitem' + (isActive ? ' on' : '')}>
                {isEditing ? (
                  <form onSubmit={e => handleRenameSubmit(e, p.id)} className="tr" style={{ width: '100%' }}>
                    <label htmlFor={`rename-${p.id}`} className="visually-hidden">
                      New profile name
                    </label>
                    <input
                      id={`rename-${p.id}`}
                      type="text"
                      className="inp sm"
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      maxLength={32}
                      required
                      autoFocus
                    />
                    <span className="ctl">
                      <button type="button" className="btn g sm" onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                      <button type="submit" className="btn sm">
                        Save
                      </button>
                    </span>
                  </form>
                ) : (
                  <div className="tr" style={{ width: '100%' }}>
                    <button
                      type="button"
                      className="pselect"
                      onClick={() => {
                        onSwitch(p.id)
                        setConfirmDeleteId(null)
                        setStatusMsg(`Switched to "${p.name}".`)
                      }}
                    >
                      <span className="pav">{p.avatar}</span>
                      <span>
                        <b>{p.name}</b> {isActive && <span className="chip">Active</span>}
                        {p.goal && <span className="mu"> · {p.goal}</span>}
                        <br />
                        <small>
                          {sum.answered} answered · {sum.accuracy}% acc · {sum.mocks} mocks
                        </small>
                      </span>
                    </button>

                    <span className="ctl">
                      {isConfirmDelete ? (
                        <>
                          <button
                            type="button"
                            className="btn sm warn-btn"
                            onClick={() => {
                              onDelete(p.id)
                              setConfirmDeleteId(null)
                              setStatusMsg(`Deleted profile "${p.name}".`)
                            }}
                          >
                            Confirm delete
                          </button>
                          <button
                            type="button"
                            className="btn g sm"
                            autoFocus
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Keep
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn g sm"
                            onClick={() => {
                              setEditingId(p.id)
                              setEditName(p.name)
                            }}
                          >
                            Rename
                          </button>
                          {profiles.length > 1 && (
                            <button
                              type="button"
                              className="btn g sm"
                              onClick={() => setConfirmDeleteId(p.id)}
                            >
                              Delete
                            </button>
                          )}
                        </>
                      )}
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="create-heading" style={{ marginTop: 16 }}>
        <h2 id="create-heading" className="subh">
          Create new profile
        </h2>
        <form onSubmit={handleCreate} noValidate className="pform">
          <div className="field">
            <label htmlFor="new-prof-name">
              Profile name <span aria-hidden="true">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="new-prof-name"
              name="profileName"
              type="text"
              className="inp"
              value={newName}
              onChange={e => {
                setNewName(e.target.value)
                if (nameErr) setNameErr('')
              }}
              onBlur={() => {
                if (newName.trim()) {
                  setNameTouched(true)
                  setNameErr(validateName(newName))
                }
              }}
              maxLength={32}
              autoComplete="off"
              required
              aria-invalid={nameTouched && !!nameErr ? 'true' : undefined}
              aria-describedby="prof-name-help prof-name-err"
            />
            <small id="prof-name-help" className="mu">
              2–32 characters (e.g., Arnold, TCS Prep, Product OA).
            </small>
            {nameErr && (
              <small id="prof-name-err" className="warn" role="alert">
                {nameErr}
              </small>
            )}
          </div>

          <div className="field">
            <label htmlFor="new-prof-goal">Target role / company (optional)</label>
            <input
              id="new-prof-goal"
              name="profileGoal"
              type="text"
              className="inp"
              value={newGoal}
              onChange={e => setNewGoal(e.target.value)}
              maxLength={48}
              autoComplete="off"
            />
          </div>

          <fieldset className="av-set">
            <legend>Avatar</legend>
            <div className="av-row">
              {AVATARS.map(av => (
                <label key={av} className={'av-opt' + (newAvatar === av ? ' on' : '')}>
                  <input
                    type="radio"
                    name="avatar"
                    value={av}
                    checked={newAvatar === av}
                    onChange={() => setNewAvatar(av)}
                    className="visually-hidden"
                  />
                  <span>{av}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button type="submit" className="btn">
            Create &amp; switch profile
          </button>
        </form>
      </section>

      <section aria-labelledby="json-heading" className="box" style={{ marginTop: 16 }}>
        <h2 id="json-heading" className="subh" style={{ marginTop: 0 }}>
          JSON File Backup &amp; Restore
        </h2>
        <p className="mu" style={{ margin: '4px 0 10px', fontSize: '.9rem' }}>
          Save your profile progress as a portable <code>.json</code> file or load one from disk.
        </p>
        <div className="ctl" style={{ justifyContent: 'flex-start' }}>
          {active && (
            <button
              type="button"
              className="btn g sm"
              onClick={() => {
                exportProfileJson(active)
                setStatusMsg(`Downloaded JSON for "${active.name}".`)
              }}
            >
              ⬇ Export "{active.name}" (.json)
            </button>
          )}
          <button
            type="button"
            className="btn g sm"
            onClick={() => {
              exportAllProfilesJson(store)
              setStatusMsg('Downloaded full backup (all profiles).')
            }}
          >
            ⬇ Export all (.json)
          </button>
          <button
            type="button"
            className="btn sm"
            onClick={() => fileInputRef.current?.click()}
          >
            ⬆ Import (.json)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="visually-hidden"
            aria-label="Import profile JSON file"
          />
        </div>
      </section>
    </dialog>
  )
}
